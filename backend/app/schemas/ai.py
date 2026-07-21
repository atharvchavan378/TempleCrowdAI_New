"""
Pydantic schemas for AI feature endpoints: crowd prediction, parking
prediction, temple recommendation, and chatbot.
"""

from datetime import date
from typing import List, Optional

from pydantic import BaseModel, Field


class CrowdPredictionRequest(BaseModel):
    """Input required to predict expected crowd levels at a temple."""

    temple_id: int
    target_date: date = Field(..., examples=["2026-08-15"])


class CrowdPredictionResponse(BaseModel):
    """Predicted crowd level output."""

    temple_id: int
    target_date: date
    predicted_crowd_level: str
    predicted_visitor_count: int
    confidence: float


class ParkingPredictionRequest(BaseModel):
    """Input required to predict parking availability at a temple."""

    temple_id: int
    target_date: date = Field(..., examples=["2026-08-15"])
    target_hour: int = Field(..., ge=0, le=23, examples=[9])


class ParkingPredictionResponse(BaseModel):
    """Predicted parking availability output."""

    temple_id: int
    target_date: date
    target_hour: int
    predicted_availability_percent: float
    recommendation: str

class PrasadPredictionRequest(BaseModel):
    temple_id: int
    target_date: date
    predicted_crowd: int


class PrasadPredictionResponse(BaseModel):
    temple_id: int
    target_date: date
    predicted_packets: int
    extra_packets_required: int
    demand_level: str


class TempleRecommendationRequest(BaseModel):
    """Input used to generate personalized temple recommendations."""

    preferred_deity: Optional[str] = None
    state: Optional[str] = None
    max_distance_km: Optional[float] = Field(None, ge=0)
    latitude: Optional[float] = Field(None, ge=-90, le=90)
    longitude: Optional[float] = Field(None, ge=-180, le=180)
    limit: int = Field(default=5, ge=1, le=50)


class RecommendedTemple(BaseModel):
    """A single recommended temple with a relevance score."""

    temple_id: int
    temple_name: str
    city: str
    state: str
    relevance_score: float


class TempleRecommendationResponse(BaseModel):
    """List of recommended temples."""

    recommendations: List[RecommendedTemple]


class ChatbotRequest(BaseModel):
    """User message sent to the AI chatbot."""

    message: str = Field(..., min_length=1, max_length=2000)
    temple_id: Optional[int] = None


class ChatbotResponse(BaseModel):
    """Chatbot reply."""

    reply: str
class QueuePredictionRequest(BaseModel):
    """Input required to predict queue waiting time."""

    temple_id: int
    target_date: date = Field(..., examples=["2026-08-15"])
    target_hour: int = Field(..., ge=0, le=23, examples=[9])


class QueuePredictionResponse(BaseModel):
    """Predicted queue information."""

    temple_id: int
    target_date: date
    target_hour: int
    estimated_waiting_time: int
    queue_level: str
    recommendation: str