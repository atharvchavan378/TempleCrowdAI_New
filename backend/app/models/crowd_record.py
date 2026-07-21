from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class CrowdRecord(Base):
    __tablename__ = "crowd_records"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    temple_id: Mapped[int] = mapped_column(
        ForeignKey("temples.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    predicted_crowd: Mapped[int] = mapped_column(Integer, nullable=False)
    queue_time: Mapped[int] = mapped_column(Integer, nullable=False)
    parking_percent: Mapped[int] = mapped_column(Integer, nullable=False)

    risk: Mapped[str] = mapped_column(String(20), nullable=False)
    weather: Mapped[str] = mapped_column(String(50), nullable=False)
    festival: Mapped[str] = mapped_column(String(100), nullable=False)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )