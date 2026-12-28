from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.orm import Scene


def list_scenes(db: Session, project_id: str) -> list[Scene]:
    return list(
        db.scalars(select(Scene).where(Scene.project_id == project_id).order_by(Scene.order_index)),
    )


def get_scene(db: Session, project_id: str, scene_id: str) -> Scene | None:
    scene = db.get(Scene, scene_id)
    if scene is None or scene.project_id != project_id:
        return None
    return scene


def create_scene(db: Session, project_id: str, data: dict) -> Scene:
    count = len(list_scenes(db, project_id))
    scene = Scene(project_id=project_id, order_index=count, **data)
    db.add(scene)
    db.commit()
    db.refresh(scene)
    return scene
