from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.orm import Shot


def list_shots(db: Session, project_id: str) -> list[Shot]:
    return list(
        db.scalars(select(Shot).where(Shot.project_id == project_id).order_by(Shot.order_index)),
    )


def get_shot(db: Session, project_id: str, shot_id: str) -> Shot | None:
    shot = db.get(Shot, shot_id)
    if shot is None or shot.project_id != project_id:
        return None
    return shot


def _next_shot_number(order_index: int) -> str:
    return f"{order_index + 1:03d}"


def create_shot(db: Session, project_id: str, data: dict) -> Shot:
    order_index = len(list_shots(db, project_id))
    shot = Shot(
        project_id=project_id,
        order_index=order_index,
        shot_number=_next_shot_number(order_index),
        **data,
    )
    db.add(shot)
    db.commit()
    db.refresh(shot)
    return shot


def update_shot(db: Session, shot: Shot, data: dict) -> Shot:
    for key, value in data.items():
        setattr(shot, key, value)
    db.commit()
    db.refresh(shot)
    return shot


def delete_shot(db: Session, shot: Shot) -> None:
    db.delete(shot)
    db.commit()
