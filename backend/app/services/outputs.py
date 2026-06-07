from __future__ import annotations

import json
from pathlib import Path


def read_json_or_raise(path: Path) -> dict:
    if not path.exists():
        raise FileNotFoundError(str(path))
    return json.loads(path.read_text(encoding="utf-8"))


def list_pngs(outputs_dir: Path) -> list[str]:
    if not outputs_dir.exists():
        return []
    return sorted([p.name for p in outputs_dir.glob("*.png")])

