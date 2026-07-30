from typing import Optional
from pydantic import BaseModel, EmailStr, ConfigDict

class UserRegister(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: Optional[str] = "Learner"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    role: str
    avatar: Optional[str] = None
    bio: Optional[str] = None
    roleTag: Optional[str] = None
    department: Optional[str] = None
    pointsScore: Optional[int] = 0
    streakDays: Optional[int] = 0
    badgeType: Optional[str] = "standard"

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class RoleSwitchRequest(BaseModel):
    targetRole: Optional[str] = None
