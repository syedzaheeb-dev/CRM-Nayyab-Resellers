from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.niche import Niche
from app.models.lead import Lead

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/stats")
def dashboard_stats(db: Session = Depends(get_db)):
    total_niches = db.query(Niche).count()
    total_leads = db.query(Lead).count()

    statuses = [
        "New", "Qualified", "Contacted", "Follow-up",
        "Interested", "Converted", "Rejected"
    ]

    status_counts = {
        status: db.query(Lead).filter(
            Lead.status == status
        ).count()
        for status in statuses
    }

    niche_stats = [
        {
            "id": niche.id,
            "name": niche.name,
            "lead_count": db.query(Lead).filter(
                Lead.niche_id == niche.id
            ).count()
        }
        for niche in db.query(Niche).all()
    ]

    return {
        "total_niches": total_niches,
        "total_leads": total_leads,
        "status_counts": status_counts,
        "niche_stats": niche_stats
    }