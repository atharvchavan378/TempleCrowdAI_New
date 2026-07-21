from datetime import date
from pydantic import BaseModel


class PredictionDashboardRequest(BaseModel):
    temple_id: int
    target_date: date
    target_hour: int


class PredictionDashboardResponse(BaseModel):
    temple_id: int
    target_date: date

    crowd_level: str
    expected_visitors: int

    parking_available: int

    estimated_waiting_time: int
    queue_level: str

    predicted_packets: int
    demand_level: str