"""
Temple and TempleImage ORM models.
"""

from datetime import datetime, time
from typing import List, Optional

from sqlalchemy import (
    Boolean,
    DateTime,
    Enum,
    Float,
    ForeignKey,
    Index,
    Integer,
    String,
    Text,
    Time,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base
from app.models.enums import TempleStatus, TempleType


class Temple(Base):
    """Represents a registered temple with full profile details."""

    __tablename__ = "temples"
    __table_args__ = (
        Index("ix_temple_state_city", "state", "city"),
        Index("ix_temple_lat_lng", "latitude", "longitude"),
    )

    id: Mapped[int] = mapped_column(primary_key=True, index=True, autoincrement=True)

    # Basic info
    temple_name: Mapped[str] = mapped_column(String(200), nullable=False, index=True)
    temple_type: Mapped[TempleType] = mapped_column(
        Enum(TempleType, name="temple_type"), nullable=False, default=TempleType.OTHER
    )
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    temple_story: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    established_year: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    founder: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)
    main_deity: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    sub_deity: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    temple_category: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    ownership: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)

    # Location
    country: Mapped[str] = mapped_column(String(100), nullable=False, default="India")
    state: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    district: Mapped[str] = mapped_column(String(100), nullable=False)
    taluka: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    village: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    area: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    city: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    pincode: Mapped[str] = mapped_column(String(10), nullable=False)
    address: Mapped[str] = mapped_column(Text, nullable=False)
    landmark: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)

    # Contact
    mobile: Mapped[str] = mapped_column(String(20), nullable=False)
    whatsapp: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    alternate_mobile: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    email: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    website: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    facebook: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    instagram: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    youtube: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    twitter: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)

    # Media
    temple_image: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)

    # Timings
    opening_time: Mapped[Optional[time]] = mapped_column(Time, nullable=True)
    closing_time: Mapped[Optional[time]] = mapped_column(Time, nullable=True)
    morning_aarti: Mapped[Optional[time]] = mapped_column(Time, nullable=True)
    afternoon_aarti: Mapped[Optional[time]] = mapped_column(Time, nullable=True)
    evening_aarti: Mapped[Optional[time]] = mapped_column(Time, nullable=True)
    night_aarti: Mapped[Optional[time]] = mapped_column(Time, nullable=True)

    # Facilities
    parking: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    washroom: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    wheelchair: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    medical_room: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    atm: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    drinking_water: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    cloak_room: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    prasad_counter: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    # Trust / legal
    trust_name: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)
    trust_registration_number: Mapped[Optional[str]] = mapped_column(
        String(100), nullable=True
    )

    # Emergency
    emergency_contact: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    nearest_hospital: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)
    police_station: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)

    # Status / ownership
    status: Mapped[TempleStatus] = mapped_column(
        Enum(TempleStatus, name="temple_status"),
        default=TempleStatus.PENDING,
        nullable=False,
        index=True,
    )
    rejection_reason: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    owner_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )

    owner = relationship("User", back_populates="temples")
    gallery_images: Mapped[List["TempleImage"]] = relationship(
        "TempleImage", back_populates="temple", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:  # pragma: no cover
        return f"<Temple id={self.id} name={self.temple_name} status={self.status}>"


class TempleImage(Base):
    """Represents a single gallery image belonging to a temple."""

    __tablename__ = "temple_images"

    id: Mapped[int] = mapped_column(primary_key=True, index=True, autoincrement=True)
    temple_id: Mapped[int] = mapped_column(
        ForeignKey("temples.id", ondelete="CASCADE"), nullable=False, index=True
    )
    image_url: Mapped[str] = mapped_column(String(500), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    temple = relationship("Temple", back_populates="gallery_images")

    def __repr__(self) -> str:  # pragma: no cover
        return f"<TempleImage id={self.id} temple_id={self.temple_id}>"