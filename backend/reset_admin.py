from app.database.session import SessionLocal

# Import ALL models so SQLAlchemy registers relationships
from app.models.user import User
from app.models.temple import Temple, TempleImage

from app.core.security import hash_password

db = SessionLocal()

user = db.query(User).filter(User.email == "atharva@test.com").first()

if user:
    user.hashed_password = hash_password("Admin@123")
    db.commit()
    print("Password reset successfully!")
else:
    print("User not found!")

db.close()