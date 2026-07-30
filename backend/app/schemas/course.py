from typing import List, Optional
from pydantic import BaseModel, ConfigDict

class LessonSchema(BaseModel):
    id: str
    title: str
    duration: str
    completed: Optional[bool] = False
    video_url: Optional[str] = None

class ModuleSchema(BaseModel):
    moduleTitle: str
    lessons: List[LessonSchema] = []

class TestimonialSchema(BaseModel):
    id: str
    name: str
    role: str
    avatar: str
    content: str

class CourseResponse(BaseModel):
    id: str
    title: str
    category: str
    level: str
    rating: float
    reviewsCount: Optional[int] = 0
    enrolled: str
    duration: str
    price: float
    originalPrice: float
    instructor: str
    instructorTitle: Optional[str] = ""
    instructorAvatar: Optional[str] = ""
    banner: Optional[str] = ""
    description: Optional[str] = ""
    learningObjectives: List[str] = []
    curriculum: List[ModuleSchema] = []
    testimonials: List[TestimonialSchema] = []

    model_config = ConfigDict(from_attributes=True)


class CourseCreate(BaseModel):
    title: str
    category: str
    level: str
    duration: str
    price: float
    originalPrice: float
    banner: Optional[str] = ""
    description: Optional[str] = ""
    learningObjectives: List[str] = []
    curriculum: List[ModuleSchema] = []
