"""
Service for uploading temple images.
"""

from pathlib import Path
from typing import List
from uuid import uuid4

from fastapi import HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.temple import Temple, TempleImage
from app.models.user import User


class UploadService:
    def __init__(self, db: Session):
        self.db = db

    async def save_image(self, file: UploadFile) -> str:
        """
        Save an uploaded image with a UUID filename.
        Returns the public image URL.
        """

        if not file.content_type or not file.content_type.startswith("image/"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only image files are allowed.",
            )

        extension = Path(file.filename).suffix.lower()

        filename = f"{uuid4()}{extension}"

        upload_path = settings.TEMPLE_UPLOAD_DIR / filename

        contents = await file.read()

        with open(upload_path, "wb") as buffer:
            buffer.write(contents)

        return f"{settings.UPLOAD_URL_PREFIX}/temples/{filename}"

    async def upload_single(
        self,
        temple_id: int,
        file: UploadFile,
        current_user: User,
    ) -> Temple:
        """
        Upload primary temple image.
        """

        temple = (
            self.db.query(Temple)
            .filter(Temple.id == temple_id)
            .first()
        )

        if not temple:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Temple not found.",
            )

        if temple.owner_id != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You are not allowed to update this temple.",
            )

        image_url = await self.save_image(file)

        temple.temple_image = image_url

        self.db.commit()
        self.db.refresh(temple)

        return temple

    async def upload_multiple(
        self,
        temple_id: int,
        files: List[UploadFile],
        current_user: User,
    ) -> Temple:
        """
        Upload gallery images.
        """

        temple = (
            self.db.query(Temple)
            .filter(Temple.id == temple_id)
            .first()
        )

        if not temple:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Temple not found.",
            )

        if temple.owner_id != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You are not allowed to update this temple.",
            )

        for file in files:
            image_url = await self.save_image(file)

            gallery = TempleImage(
                temple_id=temple.id,
                image_url=image_url,
            )

            self.db.add(gallery)

        self.db.commit()
        self.db.refresh(temple)

        return temple