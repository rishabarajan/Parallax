from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import health, projects, scenes, shots
from app.core.config import settings

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(projects.router)
app.include_router(scenes.router)
app.include_router(shots.router)
