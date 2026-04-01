from sqlalchemy import Integer, String, DECIMAL
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Campaign(Base):
    __tablename__ = "campaigns"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    goal_amount: Mapped[float] = mapped_column(DECIMAL(10, 2), nullable=False)
    raised_amount: Mapped[float] = mapped_column(DECIMAL(10, 2), nullable=False, default=0.0)
