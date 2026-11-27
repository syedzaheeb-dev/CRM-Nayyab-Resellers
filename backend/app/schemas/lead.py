from datetime import datetime

from pydantic import BaseModel, ConfigDict


class LeadCreate(BaseModel):
    niche_id: int
    business_name: str

    business_type: str | None = None
    business_model: str | None = None

    website: str | None = None
    email: str | None = None
    phone: str | None = None

    instagram: str | None = None
    facebook: str | None = None
    tiktok: str | None = None
    linkedin: str | None = None
    other_social: str | None = None

    country: str | None = None
    state: str | None = None
    city: str | None = None
    address: str | None = None
    postal_code: str | None = None

    contact_person: str | None = None
    job_title: str | None = None
    company_size: str | None = None
    store_count: int | None = None

    lead_source: str | None = None
    status: str = "New"
    priority: str = "Medium"

    notes: str | None = None
    follow_up_date: datetime | None = None


class LeadUpdate(BaseModel):
    niche_id: int | None = None
    business_name: str | None = None

    business_type: str | None = None
    business_model: str | None = None

    website: str | None = None
    email: str | None = None
    phone: str | None = None

    instagram: str | None = None
    facebook: str | None = None
    tiktok: str | None = None
    linkedin: str | None = None
    other_social: str | None = None

    country: str | None = None
    state: str | None = None
    city: str | None = None
    address: str | None = None
    postal_code: str | None = None

    contact_person: str | None = None
    job_title: str | None = None
    company_size: str | None = None
    store_count: int | None = None

    lead_source: str | None = None
    status: str | None = None
    priority: str | None = None

    notes: str | None = None
    follow_up_date: datetime | None = None


class LeadResponse(BaseModel):
    id: int
    niche_id: int
    business_name: str

    business_type: str | None
    business_model: str | None

    website: str | None
    email: str | None
    phone: str | None

    instagram: str | None
    facebook: str | None
    tiktok: str | None
    linkedin: str | None
    other_social: str | None

    country: str | None
    state: str | None
    city: str | None
    address: str | None
    postal_code: str | None

    contact_person: str | None
    job_title: str | None
    company_size: str | None
    store_count: int | None

    lead_source: str | None
    status: str
    priority: str

    notes: str | None
    follow_up_date: datetime | None

    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)