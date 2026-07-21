from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db

from app.schemas.prediction import (
    PredictionDashboardRequest,
    PredictionDashboardResponse,
)

from app.schemas.common import ResponseModel

from app.services.prediction_service import PredictionService

from app.utils.response import success_response

router = APIRouter(
    prefix="/prediction",
    tags=["Prediction Dashboard"],
)


@router.post(
    "/dashboard",
    response_model=ResponseModel[PredictionDashboardResponse],
)
def prediction_dashboard(
    payload: PredictionDashboardRequest,
    db: Session = Depends(get_db),
):

    service = PredictionService(db)

    result = service.dashboard_prediction(payload)

    return success_response(data=result)