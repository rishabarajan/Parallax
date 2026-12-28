from enum import Enum

from pydantic import BaseModel, Field


class ShotStatus(str, Enum):
    draft = "draft"
    awaiting_image = "awaiting_image"
    image_approved = "image_approved"
    details_complete = "details_complete"
    ready_for_production = "ready_for_production"


class ShotOrigin(str, Enum):
    manual = "manual"
    ai_suggested = "ai_suggested"
    natural_language = "natural_language"


class Scene(BaseModel):
    model_config = {"from_attributes": True}

    id: str
    project_id: str
    order_index: int
    heading: str
    location: str
    time_of_day: str


class SceneCreate(BaseModel):
    heading: str = ""
    location: str = ""
    time_of_day: str = ""


class ShotBase(BaseModel):
    model_config = {"from_attributes": True}

    title: str = ""
    description: str = ""
    scene_id: str
    shot_type: str = ""
    camera_angle: str = ""
    camera_movement: str = ""
    equipment: str = ""
    cast: list[str] = Field(default_factory=list)
    duration_seconds: int | None = None
    status: ShotStatus = ShotStatus.draft
    locked_instructions: str = ""
    flexible_instructions: str = ""
    image_url: str | None = None
    image_approved: bool = False


class ShotCreate(ShotBase):
    pass


class ShotUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    scene_id: str | None = None
    shot_type: str | None = None
    camera_angle: str | None = None
    camera_movement: str | None = None
    equipment: str | None = None
    cast: list[str] | None = None
    duration_seconds: int | None = None
    status: ShotStatus | None = None
    locked_instructions: str | None = None
    flexible_instructions: str | None = None
    image_url: str | None = None
    image_approved: bool | None = None
    order_index: int | None = None


class Shot(ShotBase):
    id: str
    project_id: str
    shot_number: str
    order_index: int
    origin: ShotOrigin = ShotOrigin.manual
