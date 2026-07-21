from pydantic import BaseModel
from datetime import date


class DailyCrowdCreate(BaseModel):
    temple_id: int
    date: date
    crowd: int
    parking_percent: int
    weather: str
    festival: str
    vip_visit: bool = False


class DailyCrowdResponse(DailyCrowdCreate):
    id: int

    class Config:
        from_attributes = True