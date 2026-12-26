from fastapi import APIRouter

from app.models import store
from app.schemas.shot import Scene

router = APIRouter(prefix="/api/scenes", tags=["scenes"])


@router.get("", response_model=list[Scene])
def get_scenes() -> list[Scene]:
    return store.list_scenes()
