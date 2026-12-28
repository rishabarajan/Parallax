"""Dev/test-only seed data: creates a demo project with the tea-shop/
compound mock shots used during Phase 1 development.

Never invoked by the application itself - a real filmmaker's project
must start empty. Run manually: python scripts/seed_demo.py
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.models.base import SessionLocal  # noqa: E402
from app.repositories import projects as projects_repo  # noqa: E402
from app.repositories import scenes as scenes_repo  # noqa: E402
from app.repositories import shots as shots_repo  # noqa: E402

MOCK_SCENES = [
    dict(heading="INT. TEA SHOP - DAY", location="Tea Shop", time_of_day="Day"),
    dict(heading="EXT. COMPOUND - DAY", location="Compound", time_of_day="Day"),
]

MOCK_SHOTS = [
    dict(scene_index=0, title="Establishing wide", description="Wide shot of the tea shop exterior as the character approaches.",
         shot_type="Wide", camera_angle="Eye level", camera_movement="Static", equipment="Tripod",
         cast=["Protagonist"], duration_seconds=4, status="image_approved",
         locked_instructions="Hip-level camera height", flexible_instructions="Background foot traffic optional",
         image_url=None, image_approved=False),
    dict(scene_index=0, title="OTS on protagonist", description="Over-the-shoulder shot favoring the protagonist at the counter.",
         shot_type="OTS", camera_angle="Slight low angle", camera_movement="Static", equipment="Tripod",
         cast=["Protagonist", "Shopkeeper"], duration_seconds=3, status="details_complete",
         locked_instructions="45-degree side angle", flexible_instructions="", image_url=None, image_approved=False),
    dict(scene_index=0, title="Insert - antique cup", description="Close insert of the antique cup being placed on the table.",
         shot_type="Insert", camera_angle="Top down", camera_movement="Static", equipment="Handheld",
         cast=[], duration_seconds=2, status="awaiting_image",
         locked_instructions="Cup handle must face camera-left for continuity", flexible_instructions="Steam optional",
         image_url=None, image_approved=False),
    dict(scene_index=0, title="Reaction - shopkeeper", description="Shopkeeper's reaction as he recognizes the cup.",
         shot_type="Close-up", camera_angle="Eye level", camera_movement="Static", equipment="Tripod",
         cast=["Shopkeeper"], duration_seconds=2, status="draft",
         locked_instructions="", flexible_instructions="Warm practical lighting from left", image_url=None, image_approved=False),
    dict(scene_index=1, title="Compound establishing", description="Wide establishing shot of the compound gate.",
         shot_type="Wide", camera_angle="Slight low angle", camera_movement="Slow push-in", equipment="Slider",
         cast=[], duration_seconds=5, status="image_approved",
         locked_instructions="Hip-level camera height", flexible_instructions="", image_url=None, image_approved=False),
    dict(scene_index=1, title="POV through doorway", description="POV shot looking through the compound doorway into the courtyard.",
         shot_type="POV", camera_angle="Eye level", camera_movement="Static", equipment="Handheld",
         cast=["Protagonist"], duration_seconds=3, status="ready_for_production",
         locked_instructions="Doorway frame must occupy outer thirds of composition", flexible_instructions="Courtyard foliage optional",
         image_url=None, image_approved=False),
]


def main() -> None:
    db = SessionLocal()
    try:
        project = projects_repo.create_project(db, "Demo - The Fifth Whistle (dev seed)")
        scenes = [scenes_repo.create_scene(db, project.id, data) for data in MOCK_SCENES]
        for shot_data in MOCK_SHOTS:
            scene = scenes[shot_data.pop("scene_index")]
            shots_repo.create_shot(db, project.id, {**shot_data, "scene_id": scene.id})
        print(f"Seeded demo project {project.id!r} with {len(scenes)} scenes and {len(MOCK_SHOTS)} shots.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
