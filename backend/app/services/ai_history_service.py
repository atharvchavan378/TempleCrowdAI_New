from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.models.temple_daily_data import TempleDailyData


class AIHistoryService:

    def __init__(self, db: Session):
        self.db = db

    def get_last_90_days(self, temple_id: int):

        return (
            self.db.query(TempleDailyData)
            .filter(
                TempleDailyData.temple_id == temple_id
            )
            .order_by(
                desc(TempleDailyData.date)
            )
            .limit(90)
            .all()
        )

    def get_average_visitors(self, temple_id: int):

        data = self.get_last_90_days(temple_id)

        if not data:
            return 5000

        return int(
            sum(x.visitors for x in data) / len(data)
        )

    def get_average_queue(self, temple_id: int):

        data = self.get_last_90_days(temple_id)

        if not data:
            return 30

        return int(
            sum(x.queue_time for x in data) / len(data)
        )

    def get_average_parking(self, temple_id: int):

        data = self.get_last_90_days(temple_id)

        if not data:
            return 300

        return int(
            sum(x.parking_used for x in data) / len(data)
        )

    def get_average_prasad(self, temple_id: int):

        data = self.get_last_90_days(temple_id)

        if not data:
            return 5000

        return int(
            sum(x.prasad_packets for x in data) / len(data)
        )