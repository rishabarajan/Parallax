"""Local-first project data paths, kept separate from application source.

All persistent, user-owned data (database, project assets, generation
history, exports, backups, logs) lives under a single configurable data
directory rather than inside the repository.
"""

import os
from pathlib import Path


def _resolve_data_dir() -> Path:
    override = os.environ.get("PARALLAX_DATA_DIR")
    if override:
        return Path(override)
    return Path(__file__).resolve().parents[2] / "data"


DATA_DIR = _resolve_data_dir()
DB_DIR = DATA_DIR / "db"
PROJECTS_DIR = DATA_DIR / "projects"
BACKUPS_DIR = DATA_DIR / "backups"
LOGS_DIR = DATA_DIR / "logs"

DATABASE_PATH = DB_DIR / "parallax.db"


def ensure_data_dirs() -> None:
    for path in (DB_DIR, PROJECTS_DIR, BACKUPS_DIR, LOGS_DIR):
        path.mkdir(parents=True, exist_ok=True)


def project_dir(project_id: str) -> Path:
    path = PROJECTS_DIR / project_id
    for sub in ("assets", "thumbnails", "generation_history", "exports"):
        (path / sub).mkdir(parents=True, exist_ok=True)
    return path
