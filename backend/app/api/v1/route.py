from fastapi import APIRouter
from app.services.route_service import best_route

router = APIRouter(
    prefix="/route",
    tags=["AI Route Recommendation"]
)


@router.get("/")
def get_route():
    return best_route()