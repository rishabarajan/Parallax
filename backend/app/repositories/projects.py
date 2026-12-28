from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.paths import project_dir
from app.models.orm import Project


def list_projects(db: Session) -> list[Project]:
    return list(db.scalars(select(Project).order_by(Project.created_at)))


def get_project(db: Session, project_id: str) -> Project | None:
    return db.get(Project, project_id)


def create_project(db: Session, name: str) -> Project:
    project = Project(name=name)
    db.add(project)
    db.commit()
    db.refresh(project)
    project_dir(project.id)
    return project


def update_project(db: Session, project: Project, data: dict) -> Project:
    for key, value in data.items():
        setattr(project, key, value)
    db.commit()
    db.refresh(project)
    return project


def get_or_create_default_project(db: Session) -> Project:
    """Resolve the implicit "current project" until the UI gains project switching.

    An empty project is harmless scaffolding; it must never be pre-populated
    with demo content, which would masquerade as the filmmaker's own work.
    """
    existing = db.scalars(select(Project).where(Project.archived.is_(False)).order_by(Project.created_at)).first()
    if existing:
        return existing
    return create_project(db, "Untitled Project")
