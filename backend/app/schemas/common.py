"""
Common Pydantic schemas shared across the API: the standard envelope
response format and pagination metadata.
"""

from typing import Generic, List, Optional, TypeVar

from pydantic import BaseModel, ConfigDict

DataT = TypeVar("DataT")


class ResponseModel(BaseModel, Generic[DataT]):
    """
    Standard API response envelope used by every endpoint:
    {"success": true, "message": "...", "data": ...}
    """

    success: bool = True
    message: str = "Success"
    data: Optional[DataT] = None

    model_config = ConfigDict(arbitrary_types_allowed=True)


class PaginationMeta(BaseModel):
    """Pagination metadata returned alongside list endpoints."""

    total: int
    page: int
    page_size: int
    total_pages: int


class PaginatedData(BaseModel, Generic[DataT]):
    """Generic container for a page of items plus pagination metadata."""

    items: List[DataT]
    meta: PaginationMeta
