from sqlalchemy.orm import Session

from app.models.temple_daily_data import TempleDailyData


class FestivalAIService:

    def __init__(self, db: Session):
        self.db = db

    def get_festival_multiplier(self, temple_id: int):

        history = (
            self.db.query(TempleDailyData)
            .filter(
                TempleDailyData.temple_id == temple_id
            )
            .all()
        )

        if not history:
            return 1.0

        festival_days = [
            x.visitors
            for x in history
            if x.festival
        ]

        normal_days = [
            x.visitors
            for x in history
            if not x.festival
        ]

        if len(festival_days) == 0:
            return 1.0

        if len(normal_days) == 0:
            return 1.0

        avg_festival = (
            sum(festival_days)
            / len(festival_days)
        )

        avg_normal = (
            sum(normal_days)
            / len(normal_days)
        )

        if avg_normal == 0:
            return 1.0

        return round(
            avg_festival / avg_normal,
            2,
        )