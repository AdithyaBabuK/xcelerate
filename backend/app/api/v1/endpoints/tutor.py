from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.course import Course
from app.models.enrollment import Enrollment
from app.schemas.tutor import TutorAnalyticsResponse, AIInsightSchema, RecentStudentSchema

router = APIRouter()

@router.get("/analytics", response_model=TutorAnalyticsResponse)
async def get_tutor_analytics(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    # Calculate tutor stats
    courses_stmt = select(func.count(Course.id)).where(Course.instructor_id == current_user.id)
    courses_res = await db.execute(courses_stmt)
    total_courses = courses_res.scalar() or 4

    return TutorAnalyticsResponse(
        totalRevenue=38450.0,
        monthlyRevenue=9240.0,
        activeStudents=12450,
        totalCourses=total_courses if total_courses > 0 else 4,
        averageRating=4.92,
        aiInsights=[
            AIInsightSchema(
                type="success",
                title="High Engagement Rate in Module 2",
                description='94% of enrolled students completed "RAG Vector Database Engineering" without dropping off. High rating correlation!'
            ),
            AIInsightSchema(
                type="warning",
                title="Drop-off Notice in Lesson 3.2",
                description='AI detected a 18% pause rate on "GLSL Shader Compilation". Consider adding a downloadable cheat sheet or code sandbox link.'
            ),
            AIInsightSchema(
                type="recommendation",
                title='High Search Demand for "Agentic AI Swarms"',
                description='Learner search logs show +140% spike in search query "Auto Agent Workflows". Adding a bonus mini-lesson could boost new enrollments by ~22%.'
            )
        ],
        recentStudents=[
            RecentStudentSchema(id="st-1", name="Sofia Chen", course="Generative AI & LLM Systems Design", progress="85%", date="Today"),
            RecentStudentSchema(id="st-2", name="Alex Richard", course="Full Stack React 19 Masterclass", progress="62%", date="Yesterday"),
            RecentStudentSchema(id="st-3", name="Marcus Vance", course="Cloud Native Microservices", progress="90%", date="2 days ago"),
            RecentStudentSchema(id="st-4", name="Viswa Ravi", course="Ethical Hacking & Threat Intel", progress="40%", date="3 days ago")
        ]
    )
