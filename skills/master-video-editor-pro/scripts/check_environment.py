#!/usr/bin/env python3
"""Discover tools without installing software or reading account data."""
import json
import shutil
import subprocess


def probe(name, args):
    binary = shutil.which(name)
    if binary is None:
        return {"status": "not_on_path", "path": None}
    try:
        result = subprocess.run([binary, *args], capture_output=True, text=True, timeout=10)
        lines = (result.stdout + "\n" + result.stderr).strip().splitlines()
        return {"status": "available" if result.returncode == 0 else "probe_failed", "path": binary,
                "version_line": lines[0] if lines else "", "exit_code": result.returncode}
    except (OSError, subprocess.TimeoutExpired) as error:
        return {"status": "probe_failed", "path": binary, "details": str(error)}


def main():
    commands = {"ffmpeg": ["-version"], "ffprobe": ["-version"], "python3": ["--version"],
                "node": ["--version"], "npm": ["--version"], "bun": ["--version"],
                "yt-dlp": ["--version"]}
    print(json.dumps({"tools": {name: probe(name, args) for name, args in commands.items()},
                      "note": "Missing from PATH is not proof of absence. Check project configuration. "
                              "Select only needed dependencies; accounts and editors are not probed."}, indent=2))


if __name__ == "__main__":
    main()
