from sqlalchemy.orm import Session
from app.models.temple_daily_data import TempleDailyData


class AITrainingService:

    def __init__(self, db: Session):
        self.db = db

    def get_training_data(self, temple_id: int):

        data = (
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

        return list(reversed(data))

    def prepare_features(self, temple_id: int):

        history = self.get_training_data(temple_id)

        if not history:
            return {
                "days": 0,
                "average_visitors": 0,
                "average_queue": 0,
                "average_parking": 0,
                "average_prasad": 0,
                "festival_days": 0,
                "holiday_days": 0,
            }

        total = len(history)

        return {
            "days": total,
            "average_visitors": int(
                sum(x.visitors for x in history) / total
            ),
            "average_queue": int(
                sum(x.queue_time for x in history) / total
            ),
            "average_parking": int(
                sum(x.parking_used for x in history) / total
            ),
            "average_prasad": int(
                sum(x.prasad_packets for x in history) / total
            ),
            "festival_days": sum(
                1 for x in history if x.festival
            ),
            "holiday_days": sum(
                1 for x in history if x.holiday
            ),
        }