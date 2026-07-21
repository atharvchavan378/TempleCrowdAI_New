from pydantic import BaseModel


class OwnerDashboardResponse(BaseModel):
    temple_name: str

    today_visitors: int
    tomorrow_visitors: int

    crowd_level: str

    parking_available: int

    queue_waiting_time: int

    prasad_required: int

    monthly_visitors: int

    alerts: int