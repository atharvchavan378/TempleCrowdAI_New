from pydantic import BaseModel


class CrowdPredictionRequest(BaseModel):
    temple_id: int
    temple_name: str
    city: str
    state: str
    month: int
    day: str
    is_weekend: int
    festival: str
    weather: str
    vip_visit: int


from pydantic import BaseModel

class CrowdPredictionRequest(BaseModel):
    temple_id: int
    temple_name: str
    city: str
    state: str
    month: int
    day: str
    is_weekend: int
    festival: str
    weather: str
    vip_visit: int


class CrowdPredictionResponse(BaseModel):
    predicted_crowd: int
    queue_time: int
    parking_percent: int
    risk: str
    confidence: str
    recommendation: str
    reason: str