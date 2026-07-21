"""
File upload utilities for handling temple images.

Validates uploaded images, generates UUID-based filenames, stores them
under app/uploads/temples/, and builds public-facing URLs.
"""

import uuid
from pathlib import Path
from typing import List

from fastapi import UploadFile

from app.core.config import settings
from app.utils.exceptions import BadRequestException


def _validate_image(upload_file: UploadFile) -> str:
    """
    Validate an uploaded file's extension and return the normalized
    lowercase extension (including the leading dot).
    """
    filename = upload_file.filename or ""
    extension = Path(filename).suffix.lower()
    if extension not in settings.ALLOWED_IMAGE_EXTENSIONS:
        raise BadRequestException(
            f"Unsupported file type '{extension}'. Allowed types: "
            f"{', '.join(settings.ALLOWED_IMAGE_EXTENSIONS)}"
        )
    return extension


def _read_and_validate_size(raw_bytes: bytes) -> None:
    """Ensure the uploaded file does not exceed the configured max size."""
    max_bytes = settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024
    if len(raw_bytes) > max_bytes:
        raise BadRequestException(
            f"File too large. Maximum allowed size is {settings.MAX_UPLOAD_SIZE_MB}MB"
        )


async def save_temple_image(upload_file: UploadFile) -> str:
    """
    Persist a single uploaded temple image to disk with a UUID filename.

    Returns:
        The public URL path (e.g. /uploads/temples/<uuid>.jpg) to store
        in the database.
    """
    extension = _validate_image(upload_file)
    raw_bytes = await upload_file.read()
    _read_and_validate_size(raw_bytes)

    settings.TEMPLE_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    unique_filename = f"{uuid.uuid4().hex}{extension}"
    destination = settings.TEMPLE_UPLOAD_DIR / unique_filename

    with open(destination, "wb") as buffer:
        buffer.write(raw_bytes)

    return f"{settings.UPLOAD_URL_PREFIX}/temples/{unique_filename}"


async def save_multiple_temple_images(upload_files: List[UploadFile]) -> List[str]:
    """Persist multiple uploaded temple images and return their public URLs."""
    image_urls: List[str] = []
    for upload_file in upload_files:
        image_url = await save_temple_image(upload_file)
        image_urls.append(image_url)
    return image_urls


def delete_temple_image(image_url: str) -> None:
    """Delete a previously stored temple image file from disk, if it exists."""
    filename = image_url.rsplit("/", 1)[-1]
    file_path = settings.TEMPLE_UPLOAD_DIR / filename
    if file_path.exists() and file_path.is_file():
        file_path.unlink()
