from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.services.temple_history_service import TempleHistoryService
from app.utils.response import success_response

router = APIRouter(
    prefix="/history",
    tags=["Temple History"],
)


@router.post("/import")
def import_history(
    path: str,
    db: Session = Depends(get_db),
):

    service = TempleHistoryService(db)

    result = service.import_history(path)

    return success_response(data=result)