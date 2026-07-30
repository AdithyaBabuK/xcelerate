import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Text, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String(50), primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(150), nullable=False)
    role = Column(String(50), default="Learner", nullable=False)  # 'Learner', 'Tutor', 'Admin'
    avatar_url = Column(Text, nullable=True)
    bio = Column(Text, nullable=True)
    role_tag = Column(String(100), nullable=True)  # e.g., '♡ UI/UX Dep', '⚡ AI & ML Lead'
    department = Column(String(150), nullable=True)
    
    # Leaderboard & Gamification stats
    points_score = Column(Integer, default=0, index=True)
    streak_days = Column(Integer, default=0)
    badge_type = Column(String(50), default="standard")  # 'gold', 'silver', 'bronze', 'standard'
    courses_completed_count = Column(Integer, default=0)
    recent_achievement = Column(Text, nullable=True)
    rank = Column(Integer, nullable=True)
    
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    # Relationships
    courses_created = relationship("Course", back_populates="instructor", cascade="all, delete-orphan")
    enrollments = relationship("Enrollment", back_populates="user", cascade="all, delete-orphan")
    bookmarks = relationship("CourseBookmark", back_populates="user", cascade="all, delete-orphan")
    threads = relationship("CommunityThread", back_populates="author", cascade="all, delete-orphan")
    answers = relationship("ThreadAnswer", back_populates="author", cascade="all, delete-orphan")
