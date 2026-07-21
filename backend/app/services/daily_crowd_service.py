from sqlalchemy.orm import Session

from app.models.daily_crowd import DailyCrowd


def add_record(db: Session, data):

    record = DailyCrowd(**data.model_dump())

    db.add(record)
    db.commit()
    db.refresh(record)

    return record