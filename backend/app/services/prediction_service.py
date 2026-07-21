from app.ai.crowd_prediction import predict_crowd
from app.ai.parking_prediction import predict_parking_availability
from app.ai.queue_prediction import predict_queue
from app.ai.prasad_prediction import predict_prasad

from app.services.temple_service import TempleService


class PredictionService:

    def __init__(self, db):
        self.db = db
        self.temple_service = TempleService(db)

    def dashboard_prediction(self, payload):

        # Validate Temple
        self.temple_service.get_temple_by_id(payload.temple_id)

        # Crowd Prediction
        crowd = predict_crowd(
            payload.temple_id,
            payload.target_date,
        )

        # Parking Prediction
        parking = predict_parking_availability(
            payload.temple_id,
            payload.target_date,
            payload.target_hour,
        )

        # Queue Prediction
        queue = predict_queue(
            payload.temple_id,
            payload.target_date,
            payload.target_hour,
        )

        # Prasad Prediction
        prasad = predict_prasad(
            payload.temple_id,
            payload.target_date,
            crowd["expected_visitors"],
        )

        return {
            "temple_id": payload.temple_id,
            "target_date": payload.target_date,

            "crowd_level": crowd["crowd_level"],
            "expected_visitors": crowd["expected_visitors"],

            "parking_available":
                parking["parking_availability_percent"],

            "estimated_waiting_time":
                queue["estimated_waiting_time"],

            "queue_level":
                queue["queue_level"],

            "predicted_packets":
                prasad["predicted_packets"],

            "demand_level":
                prasad["demand_level"],
        }


