from sqlalchemy.orm import Session
from sqlalchemy import and_
import pandas as pd

from app.models.temple_daily_data import TempleDailyData
from app.utils.csv_validator import validate_csv
from app.services.ai_training_service import AITrainingService


class DailyDataService:

    def __init__(self, db: Session):
        self.db = db
        self.training_service = AITrainingService(db)

    # ---------------------------------------------------
    # Convert Temple ID
    # ---------------------------------------------------

    def get_temple_id(self, value):

        # Already numeric
        try:
            return int(value)
        except Exception:
            pass

        value = str(value).strip().upper()

        # Convert TPL_001 -> 1
        if value.startswith("TPL_"):
            try:
                return int(value.replace("TPL_", ""))
            except Exception:
                pass

        raise Exception(f"Invalid Temple ID: {value}")

    # ---------------------------------------------------
    # Manual Entry
    # ---------------------------------------------------

    def add_daily_data(self, payload):

        existing = (
            self.db.query(TempleDailyData)
            .filter(
                and_(
                    TempleDailyData.temple_id == payload.temple_id,
                    TempleDailyData.date == payload.date,
                )
            )
            .first()
        )

        if existing:
            raise Exception("Daily data already exists.")

        data = TempleDailyData(
            temple_id=payload.temple_id,
            date=payload.date,
            visitors=payload.visitors,
            cars=payload.cars,
            bikes=payload.bikes,
            buses=payload.buses,
            queue_time=payload.queue_time,
            parking_used=payload.parking_used,
            parking_capacity=payload.parking_capacity,
            prasad_packets=payload.prasad_packets,
            weather=payload.weather,
            temperature=payload.temperature,
            rainfall=payload.rainfall,
            festival=bool(payload.festival),
            special_event=bool(payload.special_event),
            holiday=bool(payload.holiday),
        )

        self.db.add(data)
        self.db.commit()
        self.db.refresh(data)

        try:
            self.training_service.train_models(payload.temple_id)
        except Exception as e:
            print("Training Error:", e)

        return data

    # ---------------------------------------------------
    # CSV Upload
    # ---------------------------------------------------

    def upload_csv(self, file):

        df = pd.read_csv(file.file)

        validate_csv(df)

        imported = 0
        skipped = 0
        errors = []

        affected_temples = set()

        for index, row in df.iterrows():

            try:

                temple_id = self.get_temple_id(row["temple_id"])

                row_date = pd.to_datetime(
                    row["date"],
                    dayfirst=True
                ).date()

                existing = (
                    self.db.query(TempleDailyData)
                    .filter(
                        and_(
                            TempleDailyData.temple_id == temple_id,
                            TempleDailyData.date == row_date,
                        )
                    )
                    .first()
                )

                if existing:
                    skipped += 1
                    continue

                record = TempleDailyData(
                    temple_id=temple_id,
                    date=row_date,
                    visitors=int(row["visitors"]),
                    cars=int(row["cars"]),
                    bikes=int(row["bikes"]),
                    buses=int(row["buses"]),
                    queue_time=int(row["queue_time"]),
                    parking_used=int(row["parking_used"]),
                    parking_capacity=int(row["parking_capacity"]),
                    prasad_packets=int(row["prasad_packets"]),
                    weather=str(row["weather"]),
                    temperature=float(row["temperature"]),
                    rainfall=float(row["rainfall"]),
                    festival=bool(int(row["festival"])),
                    special_event=bool(int(row["special_event"])),
                    holiday=bool(int(row["holiday"])),
                )

                self.db.add(record)

                affected_temples.add(temple_id)

                imported += 1

            except Exception as e:

                errors.append(
                    f"Row {index + 2}: {str(e)}"
                )

        self.db.commit()

        # ---------------------------------------------------
        # Retrain AI Models
        # ---------------------------------------------------

        retrained = []

        for temple_id in affected_temples:

            try:
                self.training_service.train_models(temple_id)
                retrained.append(temple_id)
            except Exception as e:
                print(f"Training failed for Temple {temple_id}: {e}")

        return {
            "imported": imported,
            "skipped": skipped,
            "errors": errors,
            "models_retrained": retrained,
        }

    # ---------------------------------------------------
    # History
    # ---------------------------------------------------

    def get_history(self, temple_id: int):

        return (
            self.db.query(TempleDailyData)
            .filter(
                TempleDailyData.temple_id == temple_id
            )
            .order_by(
                TempleDailyData.date.desc()
            )
            .all()
        )