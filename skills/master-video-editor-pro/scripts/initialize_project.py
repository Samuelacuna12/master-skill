#!/usr/bin/env python3
"""Create an editing workspace while preserving existing files and media."""
import argparse
import json
from pathlib import Path


def create_json(path, value):
    try:
        with path.open("x", encoding="utf-8") as handle:
            json.dump(value, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
        return "created"
    except FileExistsError:
        return "preserved"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path)
    root = parser.parse_args().project.expanduser().resolve()
    directories = ("01_raw", "02_referencia", "03_recursos", "04_project", "05_exports", "06_qa")
    for name in directories:
        (root / name).mkdir(parents=True, exist_ok=True)
    profile = {"schema_version": 1, "intake_status": "pending_first_use", "client_id": None,
               "preferences": {}, "sources": [], "note": "Ask only missing information; no credentials."}
    fields = ("objective", "audience", "reference", "raw_media", "sequence", "format", "duration_target",
              "person_visibility", "captions", "motion_direction", "color", "audio", "protected_sections",
              "resources", "editor", "deliverables")
    brief = {"schema_version": 1, **{key: None for key in fields}}
    statuses = {"client-profile.json": create_json(root / "client-profile.json", profile),
                "project-brief.json": create_json(root / "project-brief.json", brief),
                "03_recursos/assets-manifest.json": create_json(root / "03_recursos/assets-manifest.json",
                                                               {"schema_version": 1, "assets": []})}
    print(json.dumps({"project": str(root), "directories": list(directories), "files": statuses},
                     ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
