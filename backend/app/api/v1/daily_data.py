from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from fastapi import UploadFile, File
import os
import pandas as pd

from app.database.session import get_db
from app.schemas.temple_history import DailyDataCreate, DailyDataResponse
from app.schemas.csv_upload import CSVUploadResponse
from app.schemas.common import ResponseModel
from app.services.daily_data_service import DailyDataService
from app.utils.response import success_response

router = APIRouter(
    prefix="/daily-data",
    tags=["Temple Daily Data"],
)


@router.post(
    "",
    response_model=ResponseModel[DailyDataResponse],
)
def add_daily_data(
    payload: DailyDataCreate,
    db: Session = Depends(get_db),
):
    service = DailyDataService(db)
    result = service.add_daily_data(payload)
    return success_response(data=result)


@router.post(
    "/upload-csv",
    response_model=ResponseModel[CSVUploadResponse],
)
def upload_csv(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    service = DailyDataService(db)
    result = service.upload_csv(file)
    return success_response(data=result)


@router.get("/download-template")
def download_template():

    template_path = "daily_data_template.csv"

    if not os.path.exists(template_path):

        columns = [
            "temple_id",
            "date",
            "visitors",
            "cars",
            "bikes",
            "buses",
            "queue_time",
            "parking_used",
            "parking_capacity",
            "prasad_packets",
            "weather",
            "temperature",
            "rainfall",
            "festival",
            "special_event",
            "holiday",
        ]

        pd.DataFrame(columns=columns).to_csv(
            template_path,
            index=False,
        )

    return FileResponse(
        path=template_path,
        filename="Temple_Daily_Data_Template.csv",
        media_type="text/csv",
    )