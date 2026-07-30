from typing import List, Optional
from pydantic import BaseModel, ConfigDict

class CandidateResponse(BaseModel):
    id: str
    rank: int
    name: str
    avatar: str
    role: str
    score: int
    badgeType: str
    coursesCompleted: int
    streakDays: int
    recentAchievement: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class MilestoneResponse(BaseModel):
    id: str
    stat: str
    title: str
    description: str
    highlightColor: str

