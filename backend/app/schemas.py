from pydantic import BaseModel
from datetime import date, time


class HCPInteractionBase(BaseModel):
    hcp_name: str
    interaction_type: str
    interaction_date: date
    interaction_time: time
    attendees: str
    topics_discussed: str
    materials_shared: str
    samples_distributed: str
    sentiment: str
    outcomes: str
    follow_up: str


class HCPInteractionCreate(HCPInteractionBase):
    pass


class HCPInteractionResponse(HCPInteractionBase):
    id: int

    class Config:
        from_attributes = True