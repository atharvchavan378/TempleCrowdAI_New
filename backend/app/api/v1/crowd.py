from fastapi import APIRouter

from app.schemas.crowd_record import (
    CrowdPredictionRequest,
    CrowdPredictionResponse,
)
from app.services.crowd_service import get_prediction

router = APIRouter(
    prefix="/crowd",
    tags=["AI Crowd Prediction"],
)


@router.post(
    "/predict",
    response_model=CrowdPredictionResponse,
)
def predict(request: CrowdPredictionRequest):
    return get_prediction(request)