from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from decimal import Decimal

from app.models.campaign import Campaign


def get_current_campaign(db: Session, campaign_id: int = 1) -> Campaign:
    campaign = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not campaign:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Campaign not found",
        )
    return campaign


def donate_to_campaign(db: Session, amount: Decimal, campaign_id: int = 1) -> Campaign:
    campaign = get_current_campaign(db, campaign_id)
    # We constrain max donation total dynamically if we want, or just let it cap loosely visually.
    # Actually, the user requirement states to cap at 100% locally. 
    # For backend, we simply increment the real value.
    campaign.raised_amount += amount
    db.commit()
    db.refresh(campaign)
    return campaign
