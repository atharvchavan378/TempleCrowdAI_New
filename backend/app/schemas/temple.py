"""
Pydantic schemas for temple creation, update, and API responses.
"""

import re
from datetime import datetime, time
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from app.models.enums import TempleStatus, TempleType

PHONE_REGEX = re.compile(r"^\+?[0-9]{10,15}$")
PINCODE_REGEX = re.compile(r"^[0-9]{4,10}$")


class TempleBase(BaseModel):
    """Shared fields between temple create and update schemas."""

    temple_name: str = Field(..., min_length=2, max_length=200)
    temple_type: TempleType = TempleType.OTHER
    description: Optional[str] = Field(None, max_length=5000)
    temple_story: Optional[str] = Field(None, max_length=10000)
    established_year: Optional[int] = Field(None, ge=1, le=datetime.now().year)
    founder: Optional[str] = Field(None, max_length=200)
    main_deity: Optional[str] = None
    sub_deity: Optional[str] = None
    temple_category: Optional[str] = None
    ownership: Optional[str] = None

    country: str = Field(default="India", max_length=100)
    state: str = Field(..., max_length=100)
    district: str = Field(..., max_length=100)
    taluka: Optional[str] = None
    village: Optional[str] = None
    area: Optional[str] = None
    city: str = Field(..., max_length=100)
    pincode: str = Field(..., max_length=10)
    address: str = Field(..., max_length=1000)
    landmark: Optional[str] = None
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)

    mobile: str = Field(..., max_length=20)
    whatsapp: Optional[str] = None
    alternate_mobile: Optional[str] = Field(None, max_length=20)
    email: Optional[EmailStr] = None
    website: Optional[str] = Field(None, max_length=255)
    facebook: Optional[str] = Field(None, max_length=255)
    instagram: Optional[str] = Field(None, max_length=255)
    youtube: Optional[str] = Field(None, max_length=255)
    twitter: Optional[str] = None

    opening_time: Optional[time] = None
    closing_time: Optional[time] = None
    morning_aarti: Optional[time] = None
    afternoon_aarti: Optional[time] = None
    evening_aarti: Optional[time] = None
    night_aarti: Optional[time] = None

    parking: bool = False
    washroom: bool = False
    wheelchair: bool = False
    medical_room: bool = False
    atm: bool = False
    drinking_water: bool = False
    cloak_room: bool = False
    prasad_counter: bool = False

    trust_name: Optional[str] = Field(None, max_length=200)
    trust_registration_number: Optional[str] = Field(None, max_length=100)

    emergency_contact: Optional[str] = Field(None, max_length=20)
    nearest_hospital: Optional[str] = Field(None, max_length=200)
    police_station: Optional[str] = Field(None, max_length=200)

    @field_validator("mobile", "alternate_mobile", "emergency_contact")
    @classmethod
    def validate_phone_fields(cls, value: Optional[str]) -> Optional[str]:
        """Validate optional/required phone-like fields against a numeric pattern."""
        if value is None or value == "":
            return value
        if not PHONE_REGEX.match(value):
            raise ValueError("Phone number must be 10-15 digits, optionally prefixed with '+'")
        return value

    @field_validator("pincode")
    @classmethod
    def validate_pincode(cls, value: str) -> str:
        """Validate the postal pincode format."""
        if not PINCODE_REGEX.match(value):
            raise ValueError("Pincode must be numeric, 4-10 digits")
        return value


class TempleCreateRequest(TempleBase):
    """Payload required to register a new temple."""

    pass


class TempleUpdateRequest(BaseModel):
    """Payload for updating an existing temple. All fields optional."""

    temple_name: Optional[str] = Field(None, min_length=2, max_length=200)
    temple_type: Optional[TempleType] = None
    description: Optional[str] = Field(None, max_length=5000)
    temple_story: Optional[str] = Field(None, max_length=10000)
    established_year: Optional[int] = Field(None, ge=1, le=datetime.now().year)
    founder: Optional[str] = Field(None, max_length=200)
    main_deity: Optional[str] = None
    sub_deity: Optional[str] = None
    temple_category: Optional[str] = None
    ownership: Optional[str] = None

    country: Optional[str] = Field(None, max_length=100)
    state: Optional[str] = Field(None, max_length=100)
    district: Optional[str] = Field(None, max_length=100)
    taluka: Optional[str] = None
    village: Optional[str] = None
    area: Optional[str] = None
    city: Optional[str] = Field(None, max_length=100)
    pincode: Optional[str] = Field(None, max_length=10)
    address: Optional[str] = Field(None, max_length=1000)
    landmark: Optional[str] = None
    latitude: Optional[float] = Field(None, ge=-90, le=90)
    longitude: Optional[float] = Field(None, ge=-180, le=180)

    mobile: Optional[str] = Field(None, max_length=20)
    whatsapp: Optional[str] = None
    alternate_mobile: Optional[str] = Field(None, max_length=20)
    email: Optional[EmailStr] = None
    website: Optional[str] = Field(None, max_length=255)
    facebook: Optional[str] = Field(None, max_length=255)
    instagram: Optional[str] = Field(None, max_length=255)
    youtube: Optional[str] = Field(None, max_length=255)
    twitter: Optional[str] = None

    opening_time: Optional[time] = None
    closing_time: Optional[time] = None
    morning_aarti: Optional[time] = None
    afternoon_aarti: Optional[time] = None
    evening_aarti: Optional[time] = None
    night_aarti: Optional[time] = None

    parking: Optional[bool] = None
    washroom: Optional[bool] = None
    wheelchair: Optional[bool] = None
    medical_room: Optional[bool] = None
    atm: Optional[bool] = None
    drinking_water: Optional[bool] = None
    cloak_room: Optional[bool] = None
    prasad_counter: Optional[bool] = None

    trust_name: Optional[str] = Field(None, max_length=200)
    trust_registration_number: Optional[str] = Field(None, max_length=100)

    emergency_contact: Optional[str] = Field(None, max_length=20)
    nearest_hospital: Optional[str] = Field(None, max_length=200)
    police_station: Optional[str] = Field(None, max_length=200)

    @field_validator("mobile", "alternate_mobile", "emergency_contact")
    @classmethod
    def validate_phone_fields(cls, value: Optional[str]) -> Optional[str]:
        """Validate optional phone-like fields against a numeric pattern."""
        if value is None or value == "":
            return value
        if not PHONE_REGEX.match(value):
            raise ValueError("Phone number must be 10-15 digits, optionally prefixed with '+'")
        return value

    @field_validator("pincode")
    @classmethod
    def validate_pincode(cls, value: Optional[str]) -> Optional[str]:
        """Validate the postal pincode format if provided."""
        if value is None:
            return value
        if not PINCODE_REGEX.match(value):
            raise ValueError("Pincode must be numeric, 4-10 digits")
        return value


class TempleImageResponse(BaseModel):
    """Representation of a single gallery image."""

    id: int
    image_url: str

    model_config = ConfigDict(from_attributes=True)


class TempleResponse(TempleBase):
    """Full temple representation returned by the API."""

    id: int
    temple_image: Optional[str] = None
    gallery_images: List[TempleImageResponse] = []
    status: TempleStatus
    rejection_reason: Optional[str] = None
    owner_id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TempleListItemResponse(BaseModel):
    """Lightweight temple representation used in list/search results."""

    id: int
    temple_name: str
    temple_type: TempleType
    city: str
    state: str
    temple_image: Optional[str] = None
    status: TempleStatus
    latitude: float
    longitude: float

    model_config = ConfigDict(from_attributes=True)


class TempleRejectRequest(BaseModel):
    """Payload required when an admin rejects a temple."""

    reason: str = Field(..., min_length=3, max_length=1000)


class TempleFilterParams(BaseModel):
    """Query parameters accepted by the temple search/filter endpoint."""

    keyword: Optional[str] = None
    temple_type: Optional[TempleType] = None
    state: Optional[str] = None
    city: Optional[str] = None
    status: Optional[TempleStatus] = None
    parking: Optional[bool] = None
    wheelchair: Optional[bool] = None