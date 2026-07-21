"""
TempleCrowdAI application entrypoint.

Initializes the FastAPI app, database tables, middleware, static file
serving for uploads, global exception handlers, and mounts the v1 API
router.
"""
from app.models import daily_crowd as _daily_crowd_model
from app.models import daily_crowd as _daily_crowd_model
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.v1.router import api_router
from app.core.config import settings
from app.database.base import Base
from app.database.session import engine
from app.utils.exceptions import register_exception_handlers

# Import models so they are registered on Base.metadata before create_all.
from app.models import user as _user_model  # noqa: F401
from app.models import temple as _temple_model  # noqa: F401
from app.models import crowd_record as _crowd_record_model


def create_application() -> FastAPI:
    """Construct and configure the FastAPI application instance."""

    application = FastAPI(
        title=settings.PROJECT_NAME,
        description=settings.PROJECT_DESCRIPTION,
        version=settings.PROJECT_VERSION,
        openapi_tags=[
            {
                "name": "Authentication",
                "description": "Signup, login, and token refresh.",
            },
            {
                "name": "Users",
                "description": "User profile management.",
            },
            {
                "name": "Temples",
                "description": "Temple registration, CRUD, search, and filtering.",
            },
            {
                "name": "Uploads",
                "description": "Temple image and gallery uploads.",
            },
            {
                "name": "Dashboard",
                "description": "Aggregate system statistics.",
            },
            {
                "name": "Admin",
                "description": "Temple approval and user administration.",
            },
            {
                "name": "AI",
                "description": "Crowd prediction, parking prediction, recommendations, chatbot.",
            },
        ],
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=settings.CORS_ALLOW_CREDENTIALS,
        allow_methods=settings.CORS_ALLOW_METHODS,
        allow_headers=settings.CORS_ALLOW_HEADERS,
    )

    register_exception_handlers(application)

    settings.TEMPLE_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

    application.mount(
        settings.UPLOAD_URL_PREFIX,
        StaticFiles(directory=str(settings.UPLOAD_DIR)),
        name="uploads",
    )

    application.include_router(
        api_router,
        prefix=settings.API_V1_PREFIX,
    )

    @application.on_event("startup")
    def on_startup() -> None:
        Base.metadata.create_all(bind=engine)

    @application.get("/", tags=["Health"], summary="Health check")
    def health_check() -> dict:
        return {
            "success": True,
            "message": f"{settings.PROJECT_NAME} API is running",
            "data": {
                "version": settings.PROJECT_VERSION,
            },
        }

    return application


app = create_application()