from fastapi import Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.models.base import get_db
from app.models.orm import Project
from app.repositories.projects import get_or_create_default_project, get_project


def resolve_project(
    project_id: str | None = Query(default=None),
    db: Session = Depends(get_db),
) -> Project:
    """Until project switching exists in the UI, requests implicitly target
    the current project: the one named, or the first non-archived project,
    auto-creating an empty one if none exists yet."""
    if project_id is not None:
        project = get_project(db, project_id)
        if project is None:
            raise HTTPException(status_code=404, detail="Project not found")
        return project
    return get_or_create_default_project(db)
