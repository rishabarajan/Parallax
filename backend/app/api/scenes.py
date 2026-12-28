from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import resolve_project
from app.models.base import get_db
from app.models.orm import Project
from app.repositories import scenes as scenes_repo
from app.schemas.shot import Scene, SceneCreate

router = APIRouter(prefix="/api/scenes", tags=["scenes"])


@router.get("", response_model=list[Scene])
def get_scenes(project: Project = Depends(resolve_project), db: Session = Depends(get_db)) -> list[Scene]:
    return scenes_repo.list_scenes(db, project.id)


@router.post("", response_model=Scene, status_code=201)
def create_scene(
    payload: SceneCreate,
    project: Project = Depends(resolve_project),
    db: Session = Depends(get_db),
) -> Scene:
    return scenes_repo.create_scene(db, project.id, payload.model_dump())
