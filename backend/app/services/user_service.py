from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserSubmitRequest


def create_user(db: Session, payload: UserSubmitRequest) -> User:
    user = User(
        name=payload.name,
        email=payload.email,
        phone=payload.phone,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user
