import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Text, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base

class CommunityThread(Base):
    __tablename__ = "community_threads"

    id = Column(String(100), primary_key=True, default=lambda: f"th-{uuid.uuid4().hex[:6]}")
    author_id = Column(String(50), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    author_name = Column(String(150), nullable=False)
    author_role = Column(String(150), nullable=True)
    avatar_url = Column(Text, nullable=True)
    
    title = Column(String(255), nullable=False)
    channel = Column(String(100), nullable=False, index=True)
    content = Column(Text, nullable=False)
    upvotes = Column(Integer, default=0)
    is_resolved = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    time_ago = Column(String(50), default="Just now")

    author = relationship("User", back_populates="threads")
    answers = relationship("ThreadAnswer", back_populates="thread", cascade="all, delete-orphan", order_by="ThreadAnswer.created_at")


class ThreadAnswer(Base):
    __tablename__ = "thread_answers"

    id = Column(String(100), primary_key=True, default=lambda: f"ans-{uuid.uuid4().hex[:6]}")
    thread_id = Column(String(100), ForeignKey("community_threads.id", ondelete="CASCADE"), nullable=False)
    author_id = Column(String(50), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    author_name = Column(String(150), nullable=False)
    author_title = Column(String(150), nullable=True)
    avatar_url = Column(Text, nullable=True)
    is_dignitary = Column(Boolean, default=False)
    
    content = Column(Text, nullable=False)
    upvotes = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    time_ago = Column(String(50), default="Just now")

    thread = relationship("CommunityThread", back_populates="answers")
    author = relationship("User", back_populates="answers")
