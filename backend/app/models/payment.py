import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Float, DateTime, ForeignKey
from app.core.database import Base

class Payment(Base):
    __tablename__ = "payments"

    id = Column(String(100), primary_key=True, default=lambda: f"TXN-{uuid.uuid4().hex[:6].upper()}-SUCCESS")
    user_id = Column(String(50), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    course_id = Column(String(100), ForeignKey("courses.id", ondelete="CASCADE"), nullable=False)
    amount = Column(Float, nullable=False)
    payment_method = Column(String(50), nullable=False)  # 'card', 'netbanking', 'upi'
    status = Column(String(50), default="success")
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
