from fastapi import APIRouter
from app.services.recommendation_service import recommend

router = APIRouter(
    prefix="/recommendation",
    tags=["AI Recommendation"]
)

@router.get("/")
def get_recommendation():
    return recommend()