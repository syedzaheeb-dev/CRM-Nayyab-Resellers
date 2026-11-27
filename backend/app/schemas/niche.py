from datetime import datetime
from pydantic import BaseModel, ConfigDict


class NicheCreate(BaseModel):
    name: str
    description: str | None = None
    icp_criteria: str | None = None


class NicheUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    icp_criteria: str | None = None


class NicheResponse(BaseModel):
    id: int
    name: str
    description: str | None
    icp_criteria: str | None
    created_at: datetime
    lead_count: int = 0

    model_config = ConfigDict(from_attributes=True)