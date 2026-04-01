from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.user import (
    ErrorDetail,
    SubmitSuccessResponse,
    UserSubmitRequest,
)
from app.schemas.campaign import CampaignResponse, DonateRequest
from app.services.user_service import create_user
from app.services.campaign_service import get_current_campaign, donate_to_campaign

router = APIRouter()


@router.get("/campaign", response_model=CampaignResponse)
def fetch_campaign(db: Session = Depends(get_db)):
    return get_current_campaign(db)


@router.post("/campaign/donate", response_model=CampaignResponse)
def submit_donation(payload: DonateRequest, db: Session = Depends(get_db)):
    return donate_to_campaign(db, payload.amount)


@router.post(
    "/submit",
    response_model=SubmitSuccessResponse,
    status_code=status.HTTP_201_CREATED,
    responses={
        422: {"model": ErrorDetail, "description": "Validation error"},
        500: {"model": ErrorDetail, "description": "Internal server error"},
    },
)
def submit_user_details(
    payload: UserSubmitRequest,
    db: Session = Depends(get_db),
) -> SubmitSuccessResponse:
    try:
        user = create_user(db, payload)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A user with this information already exists",
        )
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred",
        )
    return SubmitSuccessResponse(user=user)
