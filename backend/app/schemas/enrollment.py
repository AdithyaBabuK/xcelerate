from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from app.schemas.course import CourseResponse

class LessonToggleRequest(BaseModel):
    lesson_id: str
    completed: bool

class EnrollmentResponse(BaseModel):
    id: int
    courseId: str
    progressPercentage: int
    isCompleted: bool
    course: Optional[CourseResponse] = None

class CertificateResponse(BaseModel):
    id: str
    courseTitle: str
    issueDate: str
    credentialId: str
    grade: str
    instructor: str
    badgeColor: str

    model_config = ConfigDict(from_attributes=True)

