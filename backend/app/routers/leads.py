from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.lead import Lead
from app.models.niche import Niche
from app.schemas.lead import LeadCreate, LeadUpdate

router = APIRouter(prefix="/api/leads", tags=["Leads"])


@router.post("/")
def create_lead(data: LeadCreate, db: Session = Depends(get_db)):
    niche = db.query(Niche).filter(
        Niche.id == data.niche_id
    ).first()

    if not niche:
        raise HTTPException(404, "Selected niche does not exist")

    lead = Lead(**data.model_dump())

    db.add(lead)
    db.commit()
    db.refresh(lead)

    return lead


@router.get("/")
def get_leads(
    db: Session = Depends(get_db),
    niche_id: int | None = None,
    status: str | None = None,
    priority: str | None = None,
    city: str | None = None,
    country: str | None = None,
    business_model: str | None = None,
    search: str | None = None,
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=200)
):
    query = db.query(Lead)

    if niche_id is not None:
        query = query.filter(Lead.niche_id == niche_id)

    if status:
        query = query.filter(Lead.status.ilike(status))

    if priority:
        query = query.filter(Lead.priority.ilike(priority))

    if city:
        query = query.filter(Lead.city.ilike(f"%{city}%"))

    if country:
        query = query.filter(Lead.country.ilike(f"%{country}%"))

    if business_model:
        query = query.filter(
            Lead.business_model.ilike(f"%{business_model}%")
        )

    if search:
        term = f"%{search.strip()}%"

        query = query.filter(
            Lead.business_name.ilike(term)
            | Lead.email.ilike(term)
            | Lead.website.ilike(term)
            | Lead.contact_person.ilike(term)
            | Lead.phone.ilike(term)
        )

    total = query.count()

    results = query.order_by(
        Lead.created_at.desc()
    ).offset((page - 1) * limit).limit(limit).all()

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "results": results
    }


@router.get("/{lead_id}")
def get_lead(lead_id: int, db: Session = Depends(get_db)):
    lead = db.query(Lead).filter(
        Lead.id == lead_id
    ).first()

    if not lead:
        raise HTTPException(404, "Lead not found")

    return lead


@router.put("/{lead_id}")
def update_lead(
    lead_id: int,
    data: LeadUpdate,
    db: Session = Depends(get_db)
):
    lead = db.query(Lead).filter(
        Lead.id == lead_id
    ).first()

    if not lead:
        raise HTTPException(404, "Lead not found")

    updates = data.model_dump(exclude_unset=True)

    if updates.get("niche_id") is not None:
        niche = db.query(Niche).filter(
            Niche.id == updates["niche_id"]
        ).first()

        if not niche:
            raise HTTPException(404, "Selected niche does not exist")

    for key, value in updates.items():
        setattr(lead, key, value)

    db.commit()
    db.refresh(lead)

    return lead


@router.patch("/{lead_id}/status")
def update_status(
    lead_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    allowed_statuses = {
        "New", "Qualified", "Contacted", "Follow-up",
        "Interested", "Converted", "Rejected"
    }

    if status not in allowed_statuses:
        raise HTTPException(400, "Invalid status")

    lead = db.query(Lead).filter(
        Lead.id == lead_id
    ).first()

    if not lead:
        raise HTTPException(404, "Lead not found")

    lead.status = status
    db.commit()
    db.refresh(lead)

    return lead


@router.delete("/{lead_id}")
def delete_lead(lead_id: int, db: Session = Depends(get_db)):
    lead = db.query(Lead).filter(
        Lead.id == lead_id
    ).first()

    if not lead:
        raise HTTPException(404, "Lead not found")

    db.delete(lead)
    db.commit()

    return {"message": "Lead deleted"}