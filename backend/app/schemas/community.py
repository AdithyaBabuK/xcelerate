from typing import List, Optional
from pydantic import BaseModel, ConfigDict

class ThreadAnswerSchema(BaseModel):
    id: str
    author: str
    authorTitle: Optional[str] = "Learner"
    isDignitary: bool = False
    avatar: str
    content: str
    upvotes: int = 0
    timeAgo: str = "Just now"

    model_config = ConfigDict(from_attributes=True)

class CommunityThreadResponse(BaseModel):
    id: str
    author: str
    authorRole: Optional[str] = "Learner"
    avatar: str
    title: str
    channel: str
    content: str
    upvotes: int = 0
    answersCount: int = 0
    timeAgo: str = "Just now"
    resolved: bool = False
    answers: List[ThreadAnswerSchema] = []

    model_config = ConfigDict(from_attributes=True)


class ThreadCreateRequest(BaseModel):
    title: str
    channel: str
    content: str

class AnswerCreateRequest(BaseModel):
    content: str
