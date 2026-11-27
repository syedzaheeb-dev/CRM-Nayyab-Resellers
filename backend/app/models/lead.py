from sqlalchemy import (
    String, Text, Integer, DateTime, ForeignKey, func
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Lead(Base):
    __tablename__ = "leads"

    id: Mapped[int] = mapped_column(primary_key=True)

    niche_id: Mapped[int] = mapped_column(
        ForeignKey("niches.id", ondelete="RESTRICT"),
        index=True
    )

    business_name: Mapped[str] = mapped_column(String(250), index=True)
    business_type: Mapped[str | None] = mapped_column(String(100))
    business_model: Mapped[str | None] = mapped_column(String(100))

    website: Mapped[str | None] = mapped_column(String(500))
    email: Mapped[str | None] = mapped_column(String(255), index=True)
    phone: Mapped[str | None] = mapped_column(String(50))

    instagram: Mapped[str | None] = mapped_column(String(500))
    facebook: Mapped[str | None] = mapped_column(String(500))
    tiktok: Mapped[str | None] = mapped_column(String(500))
    linkedin: Mapped[str | None] = mapped_column(String(500))
    other_social: Mapped[str | None] = mapped_column(String(500))

    country: Mapped[str | None] = mapped_column(String(100))
    state: Mapped[str | None] = mapped_column(String(100))
    city: Mapped[str | None] = mapped_column(String(100))
    address: Mapped[str | None] = mapped_column(String(500))
    postal_code: Mapped[str | None] = mapped_column(String(30))

    contact_person: Mapped[str | None] = mapped_column(String(200))
    job_title: Mapped[str | None] = mapped_column(String(150))
    company_size: Mapped[str | None] = mapped_column(String(100))
    store_count: Mapped[int | None] = mapped_column(Integer)

    lead_source: Mapped[str | None] = mapped_column(String(100))
    status: Mapped[str] = mapped_column(
        String(50), default="New", index=True
    )
    priority: Mapped[str] = mapped_column(
        String(20), default="Medium"
    )

    notes: Mapped[str | None] = mapped_column(Text)
    follow_up_date: Mapped[DateTime | None] = mapped_column(
        DateTime(timezone=True)
    )

    created_at: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[DateTime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    niche = relationship("Niche", back_populates="leads")