"""
User service layer: profile retrieval/update and admin user management.
"""

from typing import List

from sqlalchemy.orm import Session

from app.models.enums import UserRole
from app.models.user import User
from app.schemas.user import UserUpdateRequest
from app.utils.exceptions import NotFoundException


class UserService:
    """Encapsulates business logic for user profile and administration."""

    def __init__(self, db: Session):
        self.db = db

    def get_user_by_id(self, user_id: int) -> User:
        """Fetch a user by primary key or raise NotFoundException."""
        user = self.db.get(User, user_id)
        if user is None:
            raise NotFoundException("User not found")
        return user

    def update_profile(self, user: User, payload: UserUpdateRequest) -> User:
        """Update mutable fields on the given user's profile."""
        update_data = payload.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(user, field, value)
        self.db.commit()
        self.db.refresh(user)
        return user

    def list_users(self, page: int, page_size: int) -> tuple[List[User], int]:
        """Return a paginated list of all users along with the total count."""
        query = self.db.query(User).order_by(User.created_at.desc())
        total = query.count()
        users = query.offset((page - 1) * page_size).limit(page_size).all()
        return users, total

    def update_role(self, user_id: int, role: UserRole) -> User:
        """Admin operation: change a user's role."""
        user = self.get_user_by_id(user_id)
        user.role = role
        self.db.commit()
        self.db.refresh(user)
        return user

    def update_status(self, user_id: int, is_active: bool) -> User:
        """Admin operation: activate or deactivate a user account."""
        user = self.get_user_by_id(user_id)
        user.is_active = is_active
        self.db.commit()
        self.db.refresh(user)
        return user

    def delete_user(self, user_id: int) -> None:
        """Admin operation: permanently delete a user and their temples."""
        user = self.get_user_by_id(user_id)
        self.db.delete(user)
        self.db.commit()
