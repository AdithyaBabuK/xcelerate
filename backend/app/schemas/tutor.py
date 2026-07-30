from typing import List, Optional
from pydantic import BaseModel

class AIInsightSchema(BaseModel):
    type: str
    title: str
    description: str

class RecentStudentSchema(BaseModel):
    id: str
    name: str
    course: str
    progress: str
    date: str

class TutorAnalyticsResponse(BaseModel):
    totalRevenue: float
    monthlyRevenue: float
    activeStudents: int
    totalCourses: int
    averageRating: float
    aiInsights: List[AIInsightSchema] = []
    recentStudents: List[RecentStudentSchema] = []
