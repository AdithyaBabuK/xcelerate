import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Float, Text, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base

class Course(Base):
    __tablename__ = "courses"

    id = Column(String(100), primary_key=True, default=lambda: f"course-{uuid.uuid4().hex[:8]}")
    title = Column(String(255), nullable=False, index=True)
    category = Column(String(100), nullable=False, index=True)
    level = Column(String(50), nullable=False)
    rating = Column(Float, default=5.0)
    reviews_count = Column(Integer, default=0)
    enrolled_count = Column(Integer, default=0)
    duration = Column(String(50), nullable=False)
    price = Column(Float, nullable=False)
    original_price = Column(Float, nullable=False)
    
    instructor_id = Column(String(50), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    instructor_name = Column(String(150), nullable=True)
    instructor_title = Column(String(150), nullable=True)
    instructor_avatar = Column(Text, nullable=True)
    
    banner_url = Column(Text, nullable=True)
    description = Column(Text, nullable=True)
    is_published = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    # Relationships
    instructor = relationship("User", back_populates="courses_created")
    learning_objectives = relationship("CourseLearningObjective", back_populates="course", cascade="all, delete-orphan", order_by="CourseLearningObjective.order_index")
    modules = relationship("CourseModule", back_populates="course", cascade="all, delete-orphan", order_by="CourseModule.order_index")
    testimonials = relationship("CourseTestimonial", back_populates="course", cascade="all, delete-orphan")
    bookmarks = relationship("CourseBookmark", back_populates="course", cascade="all, delete-orphan")
    enrollments = relationship("Enrollment", back_populates="course", cascade="all, delete-orphan")


class CourseLearningObjective(Base):
    __tablename__ = "course_learning_objectives"

    id = Column(Integer, primary_key=True, autoincrement=True)
    course_id = Column(String(100), ForeignKey("courses.id", ondelete="CASCADE"), nullable=False)
    objective_text = Column(Text, nullable=False)
    order_index = Column(Integer, default=0)

    course = relationship("Course", back_populates="learning_objectives")


class CourseModule(Base):
    __tablename__ = "course_modules"

    id = Column(String(100), primary_key=True, default=lambda: f"mod-{uuid.uuid4().hex[:8]}")
    course_id = Column(String(100), ForeignKey("courses.id", ondelete="CASCADE"), nullable=False)
    module_title = Column(String(255), nullable=False)
    order_index = Column(Integer, default=0)

    course = relationship("Course", back_populates="modules")
    lessons = relationship("Lesson", back_populates="module", cascade="all, delete-orphan", order_by="Lesson.order_index")


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(String(100), primary_key=True, default=lambda: f"les-{uuid.uuid4().hex[:8]}")
    module_id = Column(String(100), ForeignKey("course_modules.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    duration = Column(String(50), nullable=False)
    video_url = Column(Text, nullable=True)
    order_index = Column(Integer, default=0)
    is_free_preview = Column(Boolean, default=False)

    module = relationship("CourseModule", back_populates="lessons")


class CourseTestimonial(Base):
    __tablename__ = "course_testimonials"

    id = Column(String(100), primary_key=True, default=lambda: f"t-{uuid.uuid4().hex[:8]}")
    course_id = Column(String(100), ForeignKey("courses.id", ondelete="CASCADE"), nullable=False)
    user_name = Column(String(150), nullable=False)
    user_role = Column(String(150), nullable=True)
    avatar_url = Column(Text, nullable=True)
    content = Column(Text, nullable=False)

    course = relationship("Course", back_populates="testimonials")


class CourseBookmark(Base):
    __tablename__ = "course_bookmarks"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(50), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    course_id = Column(String(100), ForeignKey("courses.id", ondelete="CASCADE"), nullable=False)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="bookmarks")
    course = relationship("Course", back_populates="bookmarks")
