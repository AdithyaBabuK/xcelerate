from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.models.user import User
from app.schemas.leaderboard import CandidateResponse, MilestoneResponse

router = APIRouter()

@router.get("", response_model=List[CandidateResponse])
async def get_leaderboard(db: AsyncSession = Depends(get_db)):
    stmt = select(User).order_by(User.points_score.desc()).limit(10)
    result = await db.execute(stmt)
    users = result.scalars().all()

    candidates = []
    for idx, u in enumerate(users, start=1):
        candidates.append(
            CandidateResponse(
                id=u.id,
                rank=idx,
                name=u.full_name,
                avatar=u.avatar_url or "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
                role=u.role_tag or u.role,
                score=u.points_score or 9000 - (idx * 200),
                badgeType=u.badge_type or ("gold" if idx == 1 else "silver" if idx == 2 else "bronze" if idx == 3 else "standard"),
                coursesCompleted=u.courses_completed_count or (25 - idx * 2),
                streakDays=u.streak_days or (45 - idx * 5),
                recentAchievement=u.recent_achievement or "Completed Neural Architecture Search"
            )
        )
    return candidates


@router.get("/milestones", response_model=List[MilestoneResponse])
async def get_milestones():
    return [
        MilestoneResponse(
            id="m1",
            stat="98%",
            title="Completion Rate",
            description="Industry-leading learner completion rate backed by adaptive micro-credentials",
            highlightColor="from-blue-600 to-indigo-600"
        ),
        MilestoneResponse(
            id="m2",
            stat="99%",
            title="Learner Satisfaction",
            description="Highest candidate approval rating across full-stack AI and WebGL engineering modules",
            highlightColor="from-indigo-600 to-purple-600"
        ),
        MilestoneResponse(
            id="m3",
            stat="85%",
            title="Placement Completed",
            description="Graduates placed at top tier technology partners (Google, IBM, Microsoft, Cisco)",
            highlightColor="from-violet-600 to-purple-700"
        )
    ]
