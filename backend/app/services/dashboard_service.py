"""
Dashboard service layer: aggregate statistics for the admin/owner dashboard.
"""

from sqlalchemy.orm import Session

from app.ai.crowd_prediction import predict_overall_visitor_trend
from app.models.enums import TempleStatus
from app.models.temple import Temple
from app.models.user import User


class DashboardService:
    """Encapsulates business logic for dashboard summary statistics."""

    def __init__(self, db: Session):
        self.db = db

    def get_summary(self) -> dict:
        """
        Compute aggregate dashboard metrics: total/verified/pending temples,
        total visitors registered, and an overall visitor trend prediction.
        """
        total_temples = self.db.query(Temple).count()
        verified_temples = (
            self.db.query(Temple).filter(Temple.status == TempleStatus.VERIFIED).count()
        )
        pending_temples = (
            self.db.query(Temple).filter(Temple.status == TempleStatus.PENDING).count()
        )
        rejected_temples = (
            self.db.query(Temple).filter(Temple.status == TempleStatus.REJECTED).count()
        )
        total_visitors = self.db.query(User).filter(User.role == "visitor").count()
        total_users = self.db.query(User).count()

        return {
            "total_temples": total_temples,
            "verified_temples": verified_temples,
            "pending_temples": pending_temples,
            "rejected_temples": rejected_temples,
            "total_visitors": total_visitors,
            "total_users": total_users,
            "predictions": predict_overall_visitor_trend(total_temples),
        }
