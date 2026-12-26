# PARALLAX Studio

Think deeper. See differently. Tell better stories.

A local-first filmmaking and pre-production workspace. See the full product specification for vision, architecture and the phased roadmap.

## Status

**Phase 1 — Application Skeleton** (in progress). Shot List and Storyboard are two views of one shot-management workspace, backed by a canonical in-memory shot record (SQLite/SQLAlchemy persistence arrives in Phase 2).

## Stack

- Frontend: React + TypeScript + Vite + Tailwind CSS v4 + Radix primitives + Zustand + TanStack Query + React Router.
- Backend: FastAPI + Uvicorn + Pydantic.

## Running locally

Backend:

```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Frontend:

```powershell
cd frontend
npm run dev
```

The frontend expects the API at `http://127.0.0.1:8000` (see `frontend/.env`).

## Repository layout

```
backend/   FastAPI app (app/api, app/core, app/models, app/schemas)
frontend/  React app (src/app, src/modules, src/components, src/stores, src/hooks)
docs/      Architecture and planning notes
```
