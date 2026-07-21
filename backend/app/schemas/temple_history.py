from datetime import date

from pydantic import BaseModel


class DailyDataCreate(BaseModel):
    temple_id: int
    date: date

    visitors: int

    cars: int
    bikes: int
    buses: int

    queue_time: int

    parking_used: int
    parking_capacity: int

    prasad_packets: int

    weather: str

    temperature: float

    rainfall: float

    festival: bool

    special_event: bool

    holiday: bool


class DailyDataResponse(DailyDataCreate):
    id: int

    class Config:
        from_attributes = True