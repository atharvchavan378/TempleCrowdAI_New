from fastapi import APIRouter
from app.services.heatmap_service import get_heatmap

router = APIRouter(
    prefix="/heatmap",
    tags=["AI Heatmap"]
)


@router.get("/")
def heatmap():
    return get_heatmap()