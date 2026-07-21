from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.common import ResponseModel
from app.schemas.owner_dashboard import OwnerDashboardResponse
from app.services.owner_dashboard_service import OwnerDashboardService
from app.utils.response import success_response

router = APIRouter(
    prefix="/owner-dashboard",
    tags=["Owner Dashboard"],
)


@router.get(
    "/{temple_id}",
    response_model=ResponseModel[OwnerDashboardResponse],
)
def dashboard(
    temple_id: int,
    db: Session = Depends(get_db),
):
    service = OwnerDashboardService(db)

    result = service.dashboard(temple_id)

    return success_response(data=result)