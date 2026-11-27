from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.niche import Niche
from app.models.lead import Lead
from app.schemas.niche import NicheCreate, NicheUpdate

router = APIRouter(prefix="/api/niches", tags=["Niches"])


@router.post("/")
def create_niche(data: NicheCreate, db: Session = Depends(get_db)):
    existing = db.query(Niche).filter(
        Niche.name.ilike(data.name.strip())
    ).first()

    if existing:
        raise HTTPException(409, "Niche already exists")

    niche = Niche(
        name=data.name.strip(),
        description=data.description,
        icp_criteria=data.icp_criteria
    )

    db.add(niche)
    db.commit()
    db.refresh(niche)

    return niche


@router.get("/")
def get_niches(db: Session = Depends(get_db)):
    niches = db.query(Niche).order_by(Niche.id.desc()).all()

    return [
        {
            "id": niche.id,
            "name": niche.name,
            "description": niche.description,
            "icp_criteria": niche.icp_criteria,
            "created_at": niche.created_at,
            "lead_count": db.query(Lead).filter(
                Lead.niche_id == niche.id
            ).count()
        }
        for niche in niches
    ]


@router.get("/{niche_id}")
def get_niche(niche_id: int, db: Session = Depends(get_db)):
    niche = db.query(Niche).filter(
        Niche.id == niche_id
    ).first()

    if not niche:
        raise HTTPException(404, "Niche not found")

    return niche


@router.put("/{niche_id}")
def update_niche(
    niche_id: int,
    data: NicheUpdate,
    db: Session = Depends(get_db)
):
    niche = db.query(Niche).filter(
        Niche.id == niche_id
    ).first()

    if not niche:
        raise HTTPException(404, "Niche not found")

    updates = data.model_dump(exclude_unset=True)

    if "name" in updates and updates["name"]:
        updates["name"] = updates["name"].strip()

        duplicate = db.query(Niche).filter(
            Niche.name.ilike(updates["name"]),
            Niche.id != niche_id
        ).first()

        if duplicate:
            raise HTTPException(409, "Niche name already exists")

    for key, value in updates.items():
        setattr(niche, key, value)

    db.commit()
    db.refresh(niche)

    return niche


@router.delete("/{niche_id}")
def delete_niche(niche_id: int, db: Session = Depends(get_db)):
    niche = db.query(Niche).filter(
        Niche.id == niche_id
    ).first()

    if not niche:
        raise HTTPException(404, "Niche not found")

    lead_count = db.query(Lead).filter(
        Lead.niche_id == niche_id
    ).count()

    if lead_count:
        raise HTTPException(
            400,
            f"This niche contains {lead_count} leads. "
            "Move or delete leads before deleting the niche."
        )

    db.delete(niche)
    db.commit()

    return {"message": "Niche deleted"}