from datetime import date, timedelta

from sqlalchemy.orm import Session

from app.models.temple_daily_data import TempleDailyData
from app.services.temple_service import TempleService

from app.ai.crowd_prediction import predict_crowd
from app.ai.parking_prediction import predict_parking_availability
from app.ai.queue_prediction import predict_queue
from app.ai.prasad_prediction import predict_prasad


class OwnerDashboardService:

    def __init__(self, db: Session):
        self.db = db
        self.temple_service = TempleService(db)

    # ----------------------------------------------------
    # Dashboard
    # ----------------------------------------------------

    def dashboard(self, temple_id: int):

        temple = self.temple_service.get_temple_by_id(
            temple_id
        )

        today = date.today()

        tomorrow = today + timedelta(days=1)

        history = (
            self.db.query(TempleDailyData)
            .filter(
                TempleDailyData.temple_id == temple_id
            )
            .order_by(
                TempleDailyData.date.desc()
            )
            .limit(90)
            .all()
        )

        if history:

            previous_crowd = int(
                sum(x.visitors for x in history)
                / len(history)
            )

        else:

            previous_crowd = 5000

        crowd = predict_crowd(
            self.db,
            temple_id,
            tomorrow,
            previous_crowd,
        )

        parking = predict_parking_availability(
            self.db,
            temple_id,
            tomorrow,
            9,
        )

        queue = predict_queue(
            self.db,
            temple_id,
            tomorrow,
            9,
        )

        prasad = predict_prasad(
            temple_id,
            tomorrow,
            crowd["predicted_visitor_count"],
        )

        parking_percent = parking.get(
            "predicted_availability_percent",
            0,
        )

        return {
            "temple_name": temple.temple_name,
            "today_visitors": max(
                0,
                crowd["predicted_visitor_count"] - 80,
            ),
            "tomorrow_visitors": crowd["predicted_visitor_count"],
            "crowd_level": crowd["predicted_crowd_level"],
            "parking_available": round(parking_percent),
            "queue_waiting_time": queue["estimated_waiting_time"],
            "prasad_required": prasad["predicted_packets"],
            "monthly_visitors": crowd["predicted_visitor_count"] * 30,
            "alerts": 2,
        }

    # ----------------------------------------------------
    # Analytics
    # ----------------------------------------------------

    def analytics(self, temple_id: int):

        data = (
            self.db.query(TempleDailyData)
            .filter(
                TempleDailyData.temple_id == temple_id
            )
            .all()
        )

        if not data:

            return {
                "average_visitors": 0,
                "average_queue_time": 0,
                "average_parking_used": 0,
                "average_prasad_packets": 0,
                "total_days": 0,
            }

        total = len(data)

        return {

            "average_visitors": int(
                sum(x.visitors for x in data)
                / total
            ),

            "average_queue_time": int(
                sum(x.queue_time for x in data)
                / total
            ),

            "average_parking_used": int(
                sum(x.parking_used for x in data)
                / total
            ),

            "average_prasad_packets": int(
                sum(x.prasad_packets for x in data)
                / total
            ),

            "total_days": total,
        }