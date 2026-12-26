"""In-memory canonical data store for Phase 1.

This stands in for the SQLite/SQLAlchemy layer introduced in Phase 2.
Shot List, Storyboard and the Shot Details overlay all read and write
through this single store, so there is exactly one canonical record
per shot - never per-screen copies.
"""

from itertools import count
from threading import Lock

from app.schemas.shot import Scene, Shot, ShotStatus

_shot_id_counter = count(1)
_lock = Lock()


def _next_shot_number(order_index: int) -> str:
    return f"{order_index + 1:03d}"


SCENES: dict[str, Scene] = {}
SHOTS: dict[str, Shot] = {}


def _seed() -> None:
    scenes = [
        Scene(id="sc-1", order_index=0, heading="INT. TEA SHOP - DAY", location="Tea Shop", time_of_day="Day"),
        Scene(id="sc-2", order_index=1, heading="EXT. COMPOUND - DAY", location="Compound", time_of_day="Day"),
    ]
    for scene in scenes:
        SCENES[scene.id] = scene

    mock_shots = [
        dict(scene_id="sc-1", title="Establishing wide", description="Wide shot of the tea shop exterior as the character approaches.",
             shot_type="Wide", camera_angle="Eye level", camera_movement="Static", equipment="Tripod",
             cast=["Protagonist"], duration_seconds=4, status=ShotStatus.image_approved,
             locked_instructions="Hip-level camera height", flexible_instructions="Background foot traffic optional"),
        dict(scene_id="sc-1", title="OTS on protagonist", description="Over-the-shoulder shot favoring the protagonist at the counter.",
             shot_type="OTS", camera_angle="Slight low angle", camera_movement="Static", equipment="Tripod",
             cast=["Protagonist", "Shopkeeper"], duration_seconds=3, status=ShotStatus.details_complete,
             locked_instructions="45-degree side angle", flexible_instructions=""),
        dict(scene_id="sc-1", title="Insert - antique cup", description="Close insert of the antique cup being placed on the table.",
             shot_type="Insert", camera_angle="Top down", camera_movement="Static", equipment="Handheld",
             cast=[], duration_seconds=2, status=ShotStatus.awaiting_image,
             locked_instructions="Cup handle must face camera-left for continuity", flexible_instructions="Steam optional"),
        dict(scene_id="sc-1", title="Reaction - shopkeeper", description="Shopkeeper's reaction as he recognizes the cup.",
             shot_type="Close-up", camera_angle="Eye level", camera_movement="Static", equipment="Tripod",
             cast=["Shopkeeper"], duration_seconds=2, status=ShotStatus.draft,
             locked_instructions="", flexible_instructions="Warm practical lighting from left"),
        dict(scene_id="sc-2", title="Compound establishing", description="Wide establishing shot of the compound gate.",
             shot_type="Wide", camera_angle="Slight low angle", camera_movement="Slow push-in", equipment="Slider",
             cast=[], duration_seconds=5, status=ShotStatus.image_approved,
             locked_instructions="Hip-level camera height", flexible_instructions=""),
        dict(scene_id="sc-2", title="POV through doorway", description="POV shot looking through the compound doorway into the courtyard.",
             shot_type="POV", camera_angle="Eye level", camera_movement="Static", equipment="Handheld",
             cast=["Protagonist"], duration_seconds=3, status=ShotStatus.ready_for_production,
             locked_instructions="Doorway frame must occupy outer thirds of composition", flexible_instructions="Courtyard foliage optional"),
    ]

    for index, data in enumerate(mock_shots):
        shot_id = f"sh-{next(_shot_id_counter)}"
        SHOTS[shot_id] = Shot(id=shot_id, shot_number=_next_shot_number(index), order_index=index, **data)


def reset() -> None:
    SCENES.clear()
    SHOTS.clear()
    _seed()


def list_scenes() -> list[Scene]:
    return sorted(SCENES.values(), key=lambda s: s.order_index)


def list_shots() -> list[Shot]:
    return sorted(SHOTS.values(), key=lambda s: s.order_index)


def get_shot(shot_id: str) -> Shot | None:
    return SHOTS.get(shot_id)


def create_shot(data: dict) -> Shot:
    with _lock:
        order_index = len(SHOTS)
        shot_id = f"sh-{next(_shot_id_counter)}"
        shot = Shot(id=shot_id, shot_number=_next_shot_number(order_index), order_index=order_index, **data)
        SHOTS[shot_id] = shot
        return shot


def update_shot(shot_id: str, data: dict) -> Shot | None:
    with _lock:
        existing = SHOTS.get(shot_id)
        if existing is None:
            return None
        updated = existing.model_copy(update=data)
        SHOTS[shot_id] = updated
        return updated


def delete_shot(shot_id: str) -> bool:
    with _lock:
        if shot_id in SHOTS:
            del SHOTS[shot_id]
            return True
        return False


_seed()
