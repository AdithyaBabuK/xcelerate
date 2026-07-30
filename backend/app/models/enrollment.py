import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Float, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base

class Enrollment(Base):
    __tablename__ = "enrollments"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(50), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    course_id = Column(String(100), ForeignKey("courses.id", ondelete="CASCADE"), nullable=False)
    progress_percentage = Column(Integer, default=0)
    is_completed = Column(Boolean, default=False)
    enrolled_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    completed_at = Column(DateTime(timezone=True), nullable=True)

    user = relationship("User", back_populates="enrollments")
    course = relationship("Course", back_populates="enrollments")
    lesson_progresses = relationship("LessonProgress", back_populates="enrollment", cascade="all, delete-orphan")


class LessonProgress(Base):
    __tablename__ = "lesson_progress"

    id = Column(Integer, primary_key=True, autoincrement=True)
    enrollment_id = Column(Integer, ForeignKey("enrollments.id", ondelete="CASCADE"), nullable=False)
    lesson_id = Column(String(100), ForeignKey("lessons.id", ondelete="CASCADE"), nullable=False)
    is_completed = Column(Boolean, default=True)
    completed_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    enrollment = relationship("Enrollment", back_populates="lesson_progresses")


class Certificate(Base):
    __tablename__ = "certificates"

    id = Column(String(100), primary_key=True, default=lambda: f"cert-{uuid.uuid4().hex[:6]}")
    user_id = Column(String(50), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    course_id = Column(String(100), ForeignKey("courses.id", ondelete="CASCADE"), nullable=False)
    course_title = Column(String(255), nullable=False)
    credential_id = Column(String(100), unique=True, nullable=False)
    issue_date = Column(String(100), nullable=False)
    grade = Column(String(50), default="98% (Distinction)")
    instructor = Column(String(150), nullable=False)
    badge_color = Column(String(100), default="from-purple-500 to-indigo-600")
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
