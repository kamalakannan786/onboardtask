from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class UserSubmitRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=255, examples=["Arjun Mehta"])
    email: EmailStr = Field(..., examples=["arjun@example.com"])
    phone: str = Field(
        ..., min_length=7, max_length=20, pattern=r"^\+?[\d\s\-()]+$",
        examples=["+91-12345678"],
    )


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: str
    created_at: datetime

    model_config = {"from_attributes": True}


class SubmitSuccessResponse(BaseModel):
    message: str = "User details submitted successfully"
    user: UserResponse


class ErrorDetail(BaseModel):
    detail: str
