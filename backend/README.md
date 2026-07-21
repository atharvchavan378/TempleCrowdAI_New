# TempleCrowdAI Backend

AI-based Temple Management System backend built with FastAPI, SQLAlchemy,
PostgreSQL, and JWT authentication, following Clean Architecture principles.

## Folder Structure

```
backend/
├── app/
│   ├── api/
│   │   ├── deps.py            # Auth & role-based dependencies
│   │   └── v1/                # Versioned API routes
│   ├── services/               # Business logic layer
│   ├── models/                 # SQLAlchemy ORM models
│   ├── schemas/                 # Pydantic request/response schemas
│   ├── database/                # Engine, session, declarative base
│   ├── core/                    # Config, security (JWT, hashing)
│   ├── ai/                      # Dummy AI modules (crowd, parking, recommend, chatbot)
│   ├── uploads/temples/          # Uploaded temple images
│   ├── utils/                   # Response envelope, exceptions, file upload helpers
│   └── main.py                  # FastAPI app entrypoint
├── requirements.txt
└── .env.example
```

## Setup

1. Create a virtual environment and install dependencies:

   ```
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

2. Create a PostgreSQL database named `templecrowdai` and copy `.env.example`
   to `.env`, updating `DATABASE_URL` and `JWT_SECRET_KEY`.

3. Run the application:

   ```
   uvicorn app.main:app --reload
   ```

   Tables are created automatically on startup.

4. Open API docs at `http://localhost:8000/docs`.

## Authentication

* `POST /api/v1/auth/signup` — Register (admin / temple_owner / visitor).
* `POST /api/v1/auth/login` — Returns JWT access + refresh tokens.
* `POST /api/v1/auth/refresh` — Exchange refresh token for a new pair.
* Send `Authorization: Bearer <access_token>` on protected routes.

## Response Format

Every endpoint returns:

```json
{ "success": true, "message": "...", "data": { ... } }
```

## Roles

* **admin** — Approve/reject temples, manage users, full access.
* **temple_owner** — Register/manage own temples, view dashboard.
* **visitor** — Browse, search temples, use AI features, chatbot.

## AI Endpoints

All AI endpoints (`/api/v1/ai/*`) currently use deterministic dummy
heuristics (see `app/ai/`). Each function has a stable signature so the
implementation can be swapped for a trained model without touching the
service or API layers.
