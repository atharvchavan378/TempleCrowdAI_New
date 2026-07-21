from sqlalchemy.orm import Session

from app.models.temple_daily_data import TempleDailyData
from app.utils.csv_importer import load_history_csv


class TempleHistoryService:

    def __init__(self, db: Session):
        self.db = db

    def import_history(self, csv_path):

        df = load_history_csv(csv_path)

        for _, row in df.iterrows():

            obj = TempleDailyData(**row.to_dict())

            self.db.add(obj)

        self.db.commit()

        return {
            "records": len(df)
        }