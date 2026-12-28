from datetime import datetime

from pydantic import BaseModel


class Project(BaseModel):
    model_config = {"from_attributes": True}

    id: str
    name: str
    archived: bool
    created_at: datetime
    updated_at: datetime


class ProjectCreate(BaseModel):
    name: str = "Untitled Project"


class ProjectUpdate(BaseModel):
    name: str | None = None
    archived: bool | None = None
