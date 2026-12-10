#!/usr/bin/env python3
"""Produce technical evidence and sample frames; never certifies creative quality."""
import argparse
from datetime import datetime, timezone
import json
import math
from pathlib import Path
import re
import shutil
import subprocess


def resolve_tool(explicit, name):
    if explicit:
        return str(Path(explicit).expanduser().resolve())
    return shutil.which(name)


def run(command, timeout):
    try:
        result = subprocess.run(command, capture_output=True, text=True, timeout=timeout)
        return {"exit_code": result.returncode, "stdout": result.stdout, "stderr": result.stderr}
    except (OSError, subprocess.TimeoutExpired) as error:
        return {"exit_code": None, "stdout": "", "stderr": str(error)}


def evidence(result):
    return {"status": "passed" if result["exit_code"] == 0 else "failed",
            "exit_code": result["exit_code"], "details": result["stderr"][-4000:]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--output", type=Path, required=True, help="Evidence directory, separate from source")
    parser.add_argument("--ffmpeg", help="FFmpeg executable path; defaults to PATH")
    parser.add_argument("--ffprobe", help="FFprobe executable path; defaults to PATH")
    parser.add_argument("--timeout", type=int, default=300, help="Maximum seconds per command (default: 300)")
    parser.add_argument("--frames", type=int, default=12, help="Evenly spaced review frames, 1–24 (default: 12)")
    args = parser.parse_args()
    if not 1 <= args.frames <= 24 or args.timeout <= 0:
        parser.error("--frames must be 1–24 and --timeout must be positive")
    source = args.input.expanduser().resolve()
    if not source.is_file():
        parser.error("Input must be an existing regular media file")
    out = args.output.expanduser().resolve()
    if out == source or source.is_relative_to(out):
        parser.error("Source must be outside the evidence directory so generated files cannot overwrite it")
    out.mkdir(parents=True, exist_ok=True)
    ffmpeg = resolve_tool(args.ffmpeg, "ffmpeg")
    ffprobe = resolve_tool(args.ffprobe, "ffprobe")
    report = {"source": str(source), "created_utc": datetime.now(timezone.utc).isoformat(),
              "tools": {"ffmpeg": ffmpeg, "ffprobe": ffprobe}, "checks": {},
              "human_review": {"status": "required", "video": "not_watched_by_this_script",
                               "audio": "not_listened_to_by_this_script",
                               "criteria": ["narrative and pacing", "cut boundaries and lip sync", "motion curves",
                                            "caption accuracy and safe areas", "color consistency", "voice and music balance"]}}
    streams, duration = [], None
    if ffprobe:
        probe = run([ffprobe, "-v", "error", "-show_format", "-show_streams", "-of", "json", str(source)], args.timeout)
        if probe["exit_code"] == 0:
            try:
                metadata = json.loads(probe["stdout"])
                streams = metadata.get("streams", [])
                report["metadata"] = metadata
                report["checks"]["metadata"] = {"status": "passed"}
                candidate = metadata.get("format", {}).get("duration")
                if candidate is None:
                    candidate = next((s.get("duration") for s in streams if s.get("duration")), None)
                duration = float(candidate) if candidate is not None else None
                if duration is not None and (not math.isfinite(duration) or duration <= 0):
                    duration = None
            except (ValueError, TypeError) as error:
                report["checks"]["metadata"] = {"status": "failed", "details": str(error)}
        else:
            report["checks"]["metadata"] = evidence(probe)
    else:
        report["checks"]["metadata"] = {"status": "unavailable", "reason": "ffprobe_missing"}
    if ffmpeg:
        decoded = run([ffmpeg, "-v", "error", "-xerror", "-i", str(source), "-map", "0:v?", "-map", "0:a?",
                       "-f", "null", "-"], args.timeout)
        report["checks"]["full_decode"] = evidence(decoded)
        if any(s.get("codec_type") == "audio" for s in streams):
            audio = run([ffmpeg, "-hide_banner", "-nostats", "-i", str(source), "-map", "0:a:0", "-vn",
                         "-af", "ebur128=peak=true", "-f", "null", "-"], args.timeout)
            info = evidence(audio)
            summary = audio["stderr"].rsplit("Summary:", 1)[-1]
            info["summary"] = summary[-1600:]
            for key, pattern in {"integrated_lufs": r"I:\s*([-+\w.]+)\s+LUFS",
                                 "loudness_range_lu": r"LRA:\s*([-+\w.]+)\s+LU",
                                 "true_peak_dbfs": r"Peak:\s*([-+\w.]+)\s+dBFS"}.items():
                match = re.search(pattern, summary)
                if match:
                    info[key] = match.group(1)
            info["note"] = "Measurement only. No universal platform loudness target is asserted. First audio stream measured."
            report["checks"]["audio_loudness"] = info
        else:
            report["checks"]["audio_loudness"] = {"status": "not_applicable" if streams else "unavailable",
                                                    "reason": "No audio stream found" if streams else "Metadata unavailable"}
        video = next((s for s in streams if s.get("codec_type") == "video"), None)
        if video and duration:
            frames_dir = out / "frames"
            frames_dir.mkdir(exist_ok=True)
            # Container duration can include an audio tail. Prefer the video stream.
            try:
                video_duration = float(video.get("duration", duration))
                if not math.isfinite(video_duration) or video_duration <= 0:
                    video_duration = duration
            except (ValueError, TypeError):
                video_duration = duration
            try:
                a, b = video.get("avg_frame_rate", "30/1").split("/")
                fps = float(a) / float(b)
                tail = 1 / fps if fps > 0 else .05
            except (ValueError, ZeroDivisionError):
                tail = .05
            try:
                frame_count = int(video.get("nb_frames", "0"))
            except (ValueError, TypeError):
                frame_count = 0
            sampled, failures = [], []
            for i in range(args.frames):
                (frames_dir / f"frame-{i+1:02d}.jpg").unlink(missing_ok=True)
            if frame_count > 0:
                # Select by decoded frame index, including the true final frame,
                # rather than seek past its PTS due to floating-point rounding.
                count = min(args.frames, frame_count)
                indices = [round((frame_count - 1) * i / max(1, count - 1)) for i in range(count)]
                selection = "+".join(f"eq(n\\,{index})" for index in indices)
                result = run([ffmpeg, "-hide_banner", "-nostats", "-y", "-i", str(source), "-map", "0:v:0",
                              "-vf", f"select={selection},scale=540:-2,format=yuvj420p,showinfo", "-fps_mode", "vfr",
                              "-frames:v", str(count), "-q:v", "3", str(frames_dir / "frame-%02d.jpg")], args.timeout)
                timestamps = re.findall(r"\bpts_time:([-+.\deE]+)", result["stderr"])
                report["sampling"] = {"method": "decoded_frame_indices", "requested_frames": args.frames,
                                      "stream_frame_count": frame_count, "video_duration_seconds": video_duration,
                                      "includes_last_frame": True, "time_basis": "FFmpeg showinfo presentation timestamps"}
                for i, index in enumerate(indices):
                    target = frames_dir / f"frame-{i+1:02d}.jpg"
                    info = {"frame_index": index, "file": str(target)}
                    if i < len(timestamps):
                        info["time_seconds"] = float(timestamps[i])
                    if result["exit_code"] == 0 and target.is_file() and target.stat().st_size:
                        sampled.append(info)
                    else:
                        failure = {**info, **evidence(result), "status": "failed"}
                        if result["exit_code"] == 0:
                            failure["details"] = "FFmpeg returned success but no nonempty frame was produced"
                        failures.append(failure)
            else:
                # With no trustworthy frame count, leave a two-frame margin and
                # make the limited final-frame coverage explicit in the report.
                last = max(0, video_duration - 2 * tail)
                report["sampling"] = {"method": "timestamp_seek", "requested_frames": args.frames,
                                      "video_duration_seconds": video_duration, "includes_last_frame": False,
                                      "end_margin_seconds": 2 * tail, "time_basis": "requested seek timestamps"}
                for i in range(args.frames):
                    timestamp = math.floor(last * i / max(1, args.frames - 1) * 1_000_000) / 1_000_000
                    target = frames_dir / f"frame-{i+1:02d}.jpg"
                    result = run([ffmpeg, "-v", "error", "-y", "-ss", f"{timestamp:.6f}", "-i", str(source),
                                  "-map", "0:v:0", "-frames:v", "1", "-vf", "scale=540:-2,format=yuvj420p",
                                  "-q:v", "3", str(target)], args.timeout)
                    if result["exit_code"] == 0 and target.is_file() and target.stat().st_size:
                        sampled.append({"time_seconds": timestamp, "file": str(target)})
                    else:
                        failure = {"time_seconds": timestamp, **evidence(result), "status": "failed"}
                        if result["exit_code"] == 0:
                            failure["details"] = "FFmpeg returned success but no nonempty frame was produced"
                        failures.append(failure)
            report["sample_frames"] = sampled
            if failures:
                report["checks"]["sample_frames"] = {"status": "failed", "failures": failures}
                report["checks"]["contact_sheet"] = {"status": "unavailable", "reason": "Some sample frames failed"}
            else:
                report["checks"]["sample_frames"] = {"status": "passed", "count": len(sampled)}
                columns = min(4, len(sampled))
                rows = math.ceil(len(sampled) / columns)
                sheet = out / "contact-sheet.jpg"
                sheet.unlink(missing_ok=True)
                result = run([ffmpeg, "-v", "error", "-y", "-framerate", "1", "-start_number", "1",
                              "-i", str(frames_dir / "frame-%02d.jpg"), "-vf",
                              f"scale=270:-2,tile={columns}x{rows}:nb_frames={len(sampled)}:padding=4:margin=4:color=black,format=yuvj420p",
                              "-frames:v", "1", "-q:v", "3", str(sheet)], args.timeout)
                info = evidence(result)
                if result["exit_code"] == 0 and (not sheet.is_file() or not sheet.stat().st_size):
                    info["status"] = "failed"
                    info["details"] = "FFmpeg returned success but no nonempty contact sheet was produced"
                if info["status"] == "passed":
                    info["file"] = str(sheet)
                report["checks"]["contact_sheet"] = info
        else:
            report["checks"]["contact_sheet"] = {"status": "not_applicable" if streams and not video else "unavailable",
                                                   "reason": "No video stream" if streams and not video else "Video duration/metadata unavailable"}
    else:
        for name in ("full_decode", "audio_loudness", "contact_sheet"):
            report["checks"][name] = {"status": "unavailable", "reason": "ffmpeg_missing"}
    statuses = {check["status"] for check in report["checks"].values()}
    report["technical_status"] = "failed" if "failed" in statuses else "incomplete" if "unavailable" in statuses else "passed"
    report["status"] = "technical_checks_" + report["technical_status"] + "_human_review_required"
    (out / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"status": report["status"], "report": str(out / "report.json"),
                      "contact_sheet": report["checks"].get("contact_sheet", {}).get("file")}, ensure_ascii=False, indent=2))
    return 1 if report["technical_status"] == "failed" else 2 if report["technical_status"] == "incomplete" else 0


if __name__ == "__main__":
    raise SystemExit(main())
