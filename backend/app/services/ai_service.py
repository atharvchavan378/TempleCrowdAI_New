"""
AI service layer.
"""

from sqlalchemy.orm import Session

from app.services.ai_training_service import AITrainingService
from app.services.temple_service import TempleService

from app.ai.chatbot import generate_reply
from app.ai.crowd_prediction import predict_crowd
from app.ai.parking_prediction import predict_parking_availability
from app.ai.prasad_prediction import predict_prasad
from app.ai.queue_prediction import predict_queue
from app.ai.recommendation import score_temples

from app.models.enums import TempleStatus
from app.models.temple import Temple

from app.schemas.ai import (
    ChatbotRequest,
    CrowdPredictionRequest,
    ParkingPredictionRequest,
    PrasadPredictionRequest,
    QueuePredictionRequest,
    TempleRecommendationRequest,
)

from app.utils.exceptions import NotFoundException


class AIService:

    def __init__(self, db: Session):
        self.db = db
        self.temple_service = TempleService(db)
        self.training_service = AITrainingService(db)

    # ----------------------------------------------------
    # Crowd Prediction
    # ----------------------------------------------------

    def crowd_prediction(self, payload: CrowdPredictionRequest):

        self.temple_service.get_temple_by_id(payload.temple_id)

        features = self.training_service.prepare_features(
            payload.temple_id
        )

        return predict_crowd(
            db=self.db,
            temple_id=payload.temple_id,
            target_date=payload.target_date,
            previous_crowd=features["average_visitors"],
        )

    # ----------------------------------------------------
    # Parking Prediction
    # ----------------------------------------------------

    def parking_prediction(self, payload: ParkingPredictionRequest):

        self.temple_service.get_temple_by_id(payload.temple_id)

        return predict_parking_availability(
            self.db,
            payload.temple_id,
            payload.target_date,
            payload.target_hour,
        )

    # ----------------------------------------------------
    # Queue Prediction
    # ----------------------------------------------------

    def queue_prediction(self, payload: QueuePredictionRequest):

        self.temple_service.get_temple_by_id(payload.temple_id)

        return predict_queue(
            self.db,
            payload.temple_id,
            payload.target_date,
            payload.target_hour,
        )

    # ----------------------------------------------------
    # Prasad Prediction
    # ----------------------------------------------------

    def prasad_prediction(self, payload: PrasadPredictionRequest):

        self.temple_service.get_temple_by_id(payload.temple_id)

        return predict_prasad(
            payload.temple_id,
            payload.target_date,
            payload.predicted_crowd,
        )

    # ----------------------------------------------------
    # Temple Recommendation
    # ----------------------------------------------------

    def recommend_temples(self, payload: TempleRecommendationRequest):

        temples = (
            self.db.query(Temple)
            .filter(
                Temple.status == TempleStatus.VERIFIED
            )
            .all()
        )

        recommendations = score_temples(
            temples=temples,
            preferred_deity=payload.preferred_deity,
            state=payload.state,
            user_lat=payload.latitude,
            user_lon=payload.longitude,
            max_distance_km=payload.max_distance_km,
            limit=payload.limit,
        )

        return {
            "recommendations": recommendations
        }

    # ----------------------------------------------------
    # Chatbot
    # ----------------------------------------------------

    def chatbot_reply(self, payload: ChatbotRequest):

        if payload.temple_id is not None:

            temple = self.db.get(
                Temple,
                payload.temple_id,
            )

            if temple is None:
                raise NotFoundException("Temple not found")

        reply = generate_reply(
            payload.message,
            payload.temple_id,
        )

        return {
            "reply": reply
        }