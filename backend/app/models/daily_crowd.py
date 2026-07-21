from datetime import datetime

from sqlalchemy import Boolean, Date, DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class DailyCrowd(Base):
    __tablename__ = "daily_crowd"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    temple_id: Mapped[int] = mapped_column(
        ForeignKey("temples.id", ondelete="CASCADE")
    )

    date: Mapped[datetime] = mapped_column(Date)

    crowd: Mapped[int] = mapped_column(Integer)

    parking_percent: Mapped[int] = mapped_column(Integer)

    weather: Mapped[str] = mapped_column(String(50))

    festival: Mapped[str] = mapped_column(String(100))

    vip_visit: Mapped[bool] = mapped_column(Boolean, default=False)

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow
    )