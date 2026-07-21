"""
Application configuration module.

Loads all environment-driven settings for TempleCrowdAI using Pydantic
Settings. This is the single source of truth for configuration values
across the application (database, JWT, uploads, CORS, etc.).
"""

from functools import lru_cache
from pathlib import Path
from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    Central application settings loaded from environment variables
    or a `.env` file located at the backend project root.
    """

    # ---------------------------------------------------------------
    # Application
    # ---------------------------------------------------------------
    PROJECT_NAME: str = "TempleCrowdAI"
    PROJECT_DESCRIPTION: str = (
        "AI-based Temple Management System providing temple registration, "
        "crowd prediction, parking prediction, recommendations and more."
    )
    PROJECT_VERSION: str = "1.0.0"
    API_V1_PREFIX: str = "/api/v1"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    # ---------------------------------------------------------------
    # Database
    # ---------------------------------------------------------------
    DATABASE_URL: str = (
        "postgresql+psycopg2://postgres:postgres@localhost:5432/templecrowdai"
    )
    DB_POOL_SIZE: int = 10
    DB_MAX_OVERFLOW: int = 20
    DB_POOL_TIMEOUT: int = 30
    DB_ECHO: bool = False

    # ---------------------------------------------------------------
    # JWT Authentication
    # ---------------------------------------------------------------
    JWT_SECRET_KEY: str = "CHANGE_THIS_SECRET_KEY_IN_PRODUCTION_ENVIRONMENT"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    REFRESH_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    # ---------------------------------------------------------------
    # Password Hashing
    # ---------------------------------------------------------------
    PASSWORD_HASH_SCHEME: str = "bcrypt"

    # ---------------------------------------------------------------
    # File Uploads
    # ---------------------------------------------------------------
    BASE_DIR: Path = Path(__file__).resolve().parent.parent
    UPLOAD_DIR: Path = BASE_DIR / "uploads"
    TEMPLE_UPLOAD_DIR: Path = BASE_DIR / "uploads" / "temples"
    UPLOAD_URL_PREFIX: str = "/uploads"
    MAX_UPLOAD_SIZE_MB: int = 10
    ALLOWED_IMAGE_EXTENSIONS: List[str] = [".jpg", ".jpeg", ".png", ".webp"]

    # ---------------------------------------------------------------
    # CORS
    # ---------------------------------------------------------------
    CORS_ORIGINS: List[str] = ["*"]
    CORS_ALLOW_CREDENTIALS: bool = True
    CORS_ALLOW_METHODS: List[str] = ["*"]
    CORS_ALLOW_HEADERS: List[str] = ["*"]

    # ---------------------------------------------------------------
    # Pagination Defaults
    # ---------------------------------------------------------------
    DEFAULT_PAGE_SIZE: int = 10
    MAX_PAGE_SIZE: int = 100

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    """
    Return a cached singleton instance of the application settings.

    Using lru_cache ensures the .env file and environment variables
    are parsed only once during the application lifecycle.
    """
    return Settings()


settings = get_settings()
