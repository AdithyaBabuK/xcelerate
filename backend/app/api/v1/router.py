from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, courses, enrollments, checkout, leaderboard, community, tutor
)

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_router.include_router(courses.router, prefix="/courses", tags=["Courses"])
api_router.include_router(enrollments.router, prefix="/enrollments", tags=["Enrollments"])
api_router.include_router(checkout.router, prefix="/checkout", tags=["Checkout"])
api_router.include_router(leaderboard.router, prefix="/leaderboard", tags=["Leaderboard"])
api_router.include_router(community.router, prefix="/community", tags=["Community"])
api_router.include_router(tutor.router, prefix="/tutor", tags=["Tutor Studio"])
