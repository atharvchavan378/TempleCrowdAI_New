from sqlalchemy import (
    Column,
    Integer,
    String,
    Date,
    Boolean,
    Float,
    ForeignKey,
)

from app.database.base import Base


class TempleDailyData(Base):
    __tablename__ = "temple_daily_data"

    id = Column(Integer, primary_key=True, index=True)

    temple_id = Column(
        Integer,
        ForeignKey("temples.id"),
        nullable=False,
    )

    date = Column(Date, nullable=False)

    visitors = Column(Integer, default=0)

    cars = Column(Integer, default=0)

    bikes = Column(Integer, default=0)

    buses = Column(Integer, default=0)

    queue_time = Column(Integer, default=0)

    parking_used = Column(Integer, default=0)

    parking_capacity = Column(Integer, default=0)

    prasad_packets = Column(Integer, default=0)

    weather = Column(String, default="Clear")

    temperature = Column(Float, default=30)

    rainfall = Column(Float, default=0)

    festival = Column(Boolean, default=False)

    special_event = Column(Boolean, default=False)

    holiday = Column(Boolean, default=False)