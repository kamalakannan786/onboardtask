from pydantic import BaseModel, Field
from decimal import Decimal


class CampaignResponse(BaseModel):
    id: int
    name: str
    goal_amount: Decimal
    raised_amount: Decimal

    model_config = {"from_attributes": True}


class DonateRequest(BaseModel):
    amount: Decimal = Field(..., gt=0, examples=[500.0])
