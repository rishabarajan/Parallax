from fastapi import APIRouter, HTTPException

from app.models import store
from app.schemas.shot import Shot, ShotCreate, ShotUpdate

router = APIRouter(prefix="/api/shots", tags=["shots"])


@router.get("", response_model=list[Shot])
def get_shots() -> list[Shot]:
    return store.list_shots()


@router.post("", response_model=Shot, status_code=201)
def create_shot(payload: ShotCreate) -> Shot:
    return store.create_shot(payload.model_dump())


@router.get("/{shot_id}", response_model=Shot)
def get_shot(shot_id: str) -> Shot:
    shot = store.get_shot(shot_id)
    if shot is None:
        raise HTTPException(status_code=404, detail="Shot not found")
    return shot


@router.patch("/{shot_id}", response_model=Shot)
def patch_shot(shot_id: str, payload: ShotUpdate) -> Shot:
    updated = store.update_shot(shot_id, payload.model_dump(exclude_unset=True))
    if updated is None:
        raise HTTPException(status_code=404, detail="Shot not found")
    return updated


@router.delete("/{shot_id}", status_code=204)
def delete_shot(shot_id: str) -> None:
    if not store.delete_shot(shot_id):
        raise HTTPException(status_code=404, detail="Shot not found")
