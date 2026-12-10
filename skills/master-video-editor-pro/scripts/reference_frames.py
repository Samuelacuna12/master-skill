#!/usr/bin/env python3
"""Extract one image per decoded frame in a short half-open video interval."""

import argparse
from fractions import Fraction
import json
import math
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import time


TIME_BASE = re.compile(r"\bconfig in time_base:\s*(\d+/\d+)")
FRAME_PTS = re.compile(r"\bn:\s*(\d+)\s+pts:\s*(-?\d+)\s+pts_time:\s*(\S+)")


def seconds(value):
    try:
        result = Fraction(value)
    except (ValueError, ZeroDivisionError) as error:
        raise argparse.ArgumentTypeError("Use finite seconds, for example 1.25 or 5/4") from error
    if result < 0:
        raise argparse.ArgumentTypeError("Seconds must be nonnegative")
    return result


def run_ffmpeg(base, arguments, deadline):
    remaining = deadline - time.monotonic()
    if remaining <= 0:
        raise RuntimeError("The FFmpeg time limit was reached")
    try:
        result = subprocess.run(
            [*base, *arguments],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
            encoding="utf-8",
            errors="replace",
            timeout=remaining,
            check=False,
        )
    except subprocess.TimeoutExpired as error:
        raise RuntimeError("The FFmpeg time limit was reached") from error
    if result.returncode:
        raise RuntimeError(f"FFmpeg exited with code {result.returncode}\n{result.stderr[-2200:].strip()}")
    return result.stderr


def read_showinfo(log):
    showinfo = "\n".join(line for line in log.splitlines() if "showinfo" in line)
    time_bases = {Fraction(value) for value in TIME_BASE.findall(showinfo)}
    if len(time_bases) != 1:
        raise RuntimeError("FFmpeg did not report one stable video filter time base")
    frames = [(int(index), int(pts), pts_time) for index, pts, pts_time in FRAME_PTS.findall(showinfo)]
    return time_bases.pop(), frames


def extract(args, source, output, ffmpeg):
    deadline = time.monotonic() + args.timeout
    base = [ffmpeg, "-hide_banner", "-nostdin", "-nostats", "-loglevel", "info", "-xerror",
            "-copyts", "-i", str(source), "-map", "0:V:0", "-an", "-sn", "-dn",
            "-filter_threads", "1"]
    log = run_ffmpeg(base, ["-vf", "showinfo=checksum=0", "-frames:v", "1", "-f", "null", "-"], deadline)
    time_base, first = read_showinfo(log)
    if not first or first[0][0] != 0 or time_base <= 0:
        raise RuntimeError("Could not read the first displayed video's presentation timestamp")
    first_pts = first[0][1]

    # For integer PTS, ceiling both boundaries implements the exact interval [start, end).
    start_pts = first_pts + math.ceil(args.start / time_base)
    end_pts = first_pts + math.ceil(args.end / time_base)
    if not all(-(2**63) < v < 2**63 for v in (start_pts, end_pts)):
        raise RuntimeError("Requested timestamps exceed FFmpeg's integer timestamp range")

    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".reference-frames-", dir=output.parent) as temporary:
        stage = Path(temporary) / "frames"
        stage.mkdir()
        frames = []
        if start_pts < end_pts:
            codec = ["-c:v", "png"] if args.format == "png" else ["-c:v", "mjpeg", "-q:v", "2"]
            log = run_ffmpeg(base, [
                "-vf", f"trim=start_pts={start_pts}:end_pts={end_pts},showinfo=checksum=0",
                "-fps_mode", "passthrough", "-frames:v", str(args.max_frames + 1),
                *codec, "-f", "image2", "-start_number", "1", str(stage / f"frame-%06d.{args.format}"),
            ], deadline)
            actual_base, frames = read_showinfo(log)
            if actual_base != time_base:
                raise RuntimeError("FFmpeg changed the filter time base during extraction")

        images = sorted(stage.glob(f"frame-*.{args.format}"))
        if len(frames) < len(images) or (frames and not images):
            raise RuntimeError("FFmpeg output images and showinfo timestamps could not be paired")
        truncated = len(images) > args.max_frames
        if truncated:
            images.pop().unlink()

        records = []
        for index, (image, (filter_index, pts, logged_time)) in enumerate(zip(images, frames), 1):
            if filter_index != index - 1 or not start_pts <= pts < end_pts or image.stat().st_size == 0:
                raise RuntimeError("Extracted frame order, timestamp or file is inconsistent")
            elapsed = (pts - first_pts) * time_base
            records.append({
                "index": index,
                "file": image.name,
                "source_pts": pts,
                "source_pts_time_showinfo": logged_time,
                "source_seconds_exact": str(pts * time_base),
                "seconds_exact": str(elapsed),
                "seconds": float(elapsed),
            })

        status = "truncated" if truncated else "complete" if records else "empty"
        index = {
            "status": status,
            "input": str(source),
            "time_origin": "first decoded frame of the first non-attached video stream",
            "source_time_base": str(time_base),
            "source_first_pts": first_pts,
            "start_seconds_exact": str(args.start),
            "end_seconds_exact_exclusive": str(args.end),
            "max_frames": args.max_frames,
            "frame_count": len(records),
            "frames": records,
        }
        (stage / "frame-index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        stage.rename(output)
    return status, len(records)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="Local video file")
    parser.add_argument("--output", type=Path, required=True, help="New or empty output directory")
    parser.add_argument("--start", type=seconds, required=True, help="Inclusive start in seconds from the first video frame")
    parser.add_argument("--end", type=seconds, required=True, help="Exclusive end in seconds from the first video frame")
    parser.add_argument("--format", choices=("png", "jpg"), default="png", help="Image format (default: png)")
    parser.add_argument("--ffmpeg", help="FFmpeg 5.1+ executable name or path (default: ffmpeg on PATH)")
    parser.add_argument("--max-frames", type=int, default=300, help="Stop after this many frames, 1–1200 (default: 300)")
    parser.add_argument("--timeout", type=int, default=90, help="Total FFmpeg time limit in seconds, 1–600 (default: 90)")
    args = parser.parse_args()

    source = args.input.expanduser().resolve()
    output = args.output.expanduser().resolve()
    ffmpeg = shutil.which(str(Path(args.ffmpeg).expanduser()) if args.ffmpeg else "ffmpeg")
    if args.end <= args.start:
        parser.error("--end must be greater than --start")
    if not 1 <= args.max_frames <= 1200 or not 1 <= args.timeout <= 600:
        parser.error("--max-frames must be 1–1200 and --timeout must be 1–600")
    if not source.is_file():
        parser.error("input must be an existing video file")
    if output == source or output in source.parents:
        parser.error("output directory must be separate from the input file")
    if output.exists() and (not output.is_dir() or any(output.iterdir())):
        parser.error("output must be a new or empty directory")
    if not ffmpeg:
        parser.error("FFmpeg was not found. Use --ffmpeg to provide its executable")

    try:
        status, count = extract(args, source, output, ffmpeg)
    except (OSError, RuntimeError) as error:
        print(f"Extraction failed: {error}", file=sys.stderr)
        return 1
    print(f"{count} frames, {status}. Index: {output / 'frame-index.json'}")
    return {"complete": 0, "truncated": 3, "empty": 4}[status]


if __name__ == "__main__":
    sys.exit(main())
