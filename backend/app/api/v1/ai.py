"""
AI feature API routes: crowd prediction, parking prediction, temple
recommendation, and chatbot. Backed by dummy heuristic implementations
that are easy to replace with real trained models later.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.ai import (
    ChatbotRequest,
    ChatbotResponse,
    CrowdPredictionRequest,
    CrowdPredictionResponse,
    ParkingPredictionRequest,
    ParkingPredictionResponse,
    QueuePredictionRequest,
    QueuePredictionResponse,
    TempleRecommendationRequest,
    TempleRecommendationResponse,
    PrasadPredictionRequest,
    PrasadPredictionResponse,
)
from app.schemas.common import ResponseModel
from app.services.ai_service import AIService
from app.utils.response import success_response

router = APIRouter(prefix="/ai", tags=["AI"])


@router.post(
    "/crowd-prediction",
    response_model=ResponseModel[CrowdPredictionResponse],
    summary="Predict crowd levels",
    description="Predict the expected crowd level and visitor count for a temple "
    "on a given date.",
)
def crowd_prediction(payload: CrowdPredictionRequest, db: Session = Depends(get_db)) -> dict:
    """Predict crowd levels for a temple on a given date."""
    service = AIService(db)
    result = service.crowd_prediction(payload)
    return success_response(data=result)


@router.post(
    "/parking-prediction",
    response_model=ResponseModel[ParkingPredictionResponse],
    summary="Predict parking availability",
    description="Predict parking space availability percentage for a temple at a "
    "specific date and hour.",
)
def parking_prediction(
    payload: ParkingPredictionRequest, db: Session = Depends(get_db)
) -> dict:
    """Predict parking availability for a temple at a given date and hour."""
    service = AIService(db)
    result = service.parking_prediction(payload)
    return success_response(data=result)


@router.post(
    "/recommend",
    response_model=ResponseModel[TempleRecommendationResponse],
    summary="Get temple recommendations",
    description="Return a ranked list of recommended verified temples based on "
    "preferred deity, state, and proximity.",
)
def recommend_temples(
    payload: TempleRecommendationRequest, db: Session = Depends(get_db)
) -> dict:
    """Generate personalized temple recommendations."""
    service = AIService(db)
    result = service.recommend_temples(payload)
    return success_response(data=result)


@router.post(
    "/chatbot",
    response_model=ResponseModel[ChatbotResponse],
    summary="Chat with the AI assistant",
    description="Send a message to the temple information chatbot and receive a reply.",
)
def chatbot(payload: ChatbotRequest, db: Session = Depends(get_db)) -> dict:
    """Generate a chatbot reply to a user's message."""
    service = AIService(db)
    result = service.chatbot_reply(payload)
    return success_response(data=result)
@router.post(
    "/queue-prediction",
    response_model=ResponseModel[QueuePredictionResponse],
    summary="Predict queue waiting time",
    description="Predict the expected queue waiting time for a temple.",
)
def queue_prediction(
    payload: QueuePredictionRequest,
    db: Session = Depends(get_db),
) -> dict:
    """Predict queue waiting time."""
    service = AIService(db)
    result = service.queue_prediction(payload)
    return success_response(data=result)


@router.post(
    "/prasad-prediction",
    response_model=ResponseModel[PrasadPredictionResponse],
    summary="Predict Prasad Requirement",
    description="Predict how much prasad should be prepared.",
)
def prasad_prediction(
    payload: PrasadPredictionRequest,
    db: Session = Depends(get_db),
) -> dict:
    service = AIService(db)
    result = service.prasad_prediction(payload)
    return success_response(data=result)
