from pydantic import BaseModel


class CSVUploadResponse(BaseModel):
    imported: int
    skipped: int
    errors: list[str]