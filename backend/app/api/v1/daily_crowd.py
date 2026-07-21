from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.daily_crowd import DailyCrowdCreate
from app.services.daily_crowd_service import add_record

router = APIRouter(
    prefix="/daily-crowd",
    tags=["Daily Crowd"]
)


@router.post("/")
def create_record(
    request: DailyCrowdCreate,
    db: Session = Depends(get_db)
):
    return add_record(db, request)