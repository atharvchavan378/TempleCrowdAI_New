"""
Reusable FastAPI dependencies: database session, current user resolution,
and role-based access guards.
"""

from typing import Callable, List

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError
from sqlalchemy.orm import Session

from app.core.security import decode_token
from app.database.session import get_db
from app.models.enums import UserRole
from app.models.user import User
from app.utils.exceptions import ForbiddenException, UnauthorizedException

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")


def get_current_user(
    token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)
) -> User:
    """
    Resolve the currently authenticated user from the bearer JWT token.

    Raises:
        UnauthorizedException: If the token is invalid, expired, or the
            referenced user no longer exists / is inactive.
    """
    try:
        payload = decode_token(token)
        if payload.get("type") != "access":
            raise UnauthorizedException("Invalid token type")
        user_id = payload.get("sub")
        if user_id is None:
            raise UnauthorizedException("Invalid token payload")
    except JWTError as exc:
        raise UnauthorizedException("Could not validate credentials") from exc

    user = db.get(User, int(user_id))
    if user is None:
        raise UnauthorizedException("User not found")
    if not user.is_active:
        raise UnauthorizedException("User account is inactive")
    return user


def require_roles(allowed_roles: List[UserRole]) -> Callable[[User], User]:
    """
    Build a dependency that ensures the current user holds one of the
    given roles, raising ForbiddenException otherwise.
    """

    def role_checker(current_user: User = Depends(get_current_user)) -> User:
        if current_user.role not in allowed_roles:
            raise ForbiddenException(
                f"Role '{current_user.role.value}' is not permitted to access this resource"
            )
        return current_user

    return role_checker


require_admin = require_roles([UserRole.ADMIN])
require_temple_owner = require_roles([UserRole.ADMIN, UserRole.TEMPLE_OWNER])
require_any_authenticated = get_current_user
