from app.ai.predict import predict_crowd
from app.schemas.crowd_record import CrowdPredictionRequest


def get_prediction(request: CrowdPredictionRequest):
    result = predict_crowd(
        temple_id=request.temple_id,
        temple_name=request.temple_name,
        city=request.city,
        state=request.state,
        month=request.month,
        day=request.day,
        is_weekend=request.is_weekend,
        festival=request.festival,
        weather=request.weather,
        vip_visit=request.vip_visit,
    )

    return result