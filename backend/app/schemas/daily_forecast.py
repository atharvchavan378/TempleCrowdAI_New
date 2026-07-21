from pydantic import BaseModel


class DailyForecastResponse(BaseModel):
    date: str
    predicted_crowd: int
    parking_percent: int
    queue_time: int
    risk: str