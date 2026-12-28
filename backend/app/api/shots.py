from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import resolve_project
from app.models.base import get_db
from app.models.orm import Project
from app.repositories import shots as shots_repo
from app.schemas.shot import Shot, ShotCreate, ShotUpdate

router = APIRouter(prefix="/api/shots", tags=["shots"])


@router.get("", response_model=list[Shot])
def get_shots(project: Project = Depends(resolve_project), db: Session = Depends(get_db)) -> list[Shot]:
    return shots_repo.list_shots(db, project.id)


@router.post("", response_model=Shot, status_code=201)
def create_shot(
    payload: ShotCreate,
    project: Project = Depends(resolve_project),
    db: Session = Depends(get_db),
) -> Shot:
    return shots_repo.create_shot(db, project.id, payload.model_dump())


@router.get("/{shot_id}", response_model=Shot)
def get_shot(
    shot_id: str,
    project: Project = Depends(resolve_project),
    db: Session = Depends(get_db),
) -> Shot:
    shot = shots_repo.get_shot(db, project.id, shot_id)
    if shot is None:
        raise HTTPException(status_code=404, detail="Shot not found")
    return shot


@router.patch("/{shot_id}", response_model=Shot)
def patch_shot(
    shot_id: str,
    payload: ShotUpdate,
    project: Project = Depends(resolve_project),
    db: Session = Depends(get_db),
) -> Shot:
    shot = shots_repo.get_shot(db, project.id, shot_id)
    if shot is None:
        raise HTTPException(status_code=404, detail="Shot not found")
    return shots_repo.update_shot(db, shot, payload.model_dump(exclude_unset=True))


@router.delete("/{shot_id}", status_code=204)
def delete_shot(
    shot_id: str,
    project: Project = Depends(resolve_project),
    db: Session = Depends(get_db),
) -> None:
    shot = shots_repo.get_shot(db, project.id, shot_id)
    if shot is None:
        raise HTTPException(status_code=404, detail="Shot not found")
    shots_repo.delete_shot(db, shot)
