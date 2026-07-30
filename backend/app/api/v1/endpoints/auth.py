from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.core.security import get_password_hash, verify_password, create_access_token, get_current_user
from app.models.user import User
from app.schemas.auth import UserRegister, UserLogin, TokenResponse, UserResponse, RoleSwitchRequest

router = APIRouter()

@router.post("/register", response_model=TokenResponse)
async def register(user_in: UserRegister, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == user_in.email))
    existing_user = result.scalars().first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )
    
    user = User(
        email=user_in.email,
        password_hash=get_password_hash(user_in.password),
        full_name=user_in.name,
        role=user_in.role or "Learner",
        avatar_url=None
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)

    access_token = create_access_token(subject=user.id)
    user_resp = UserResponse(
        id=user.id,
        email=user.email,
        name=user.full_name,
        role=user.role,
        avatar=user.avatar_url,
        bio=user.bio,
        roleTag=user.role_tag,
        department=user.department,
        pointsScore=user.points_score,
        streakDays=user.streak_days,
        badgeType=user.badge_type
    )
    return TokenResponse(access_token=access_token, user=user_resp)


@router.post("/login", response_model=TokenResponse)
async def login(user_in: UserLogin, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == user_in.email))
    user = result.scalars().first()
    if not user or not verify_password(user_in.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    access_token = create_access_token(subject=user.id)
    user_resp = UserResponse(
        id=user.id,
        email=user.email,
        name=user.full_name,
        role=user.role,
        avatar=user.avatar_url,
        bio=user.bio,
        roleTag=user.role_tag,
        department=user.department,
        pointsScore=user.points_score,
        streakDays=user.streak_days,
        badgeType=user.badge_type
    )
    return TokenResponse(access_token=access_token, user=user_resp)


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    return UserResponse(
        id=current_user.id,
        email=current_user.email,
        name=current_user.full_name,
        role=current_user.role,
        avatar=current_user.avatar_url,
        bio=current_user.bio,
        roleTag=current_user.role_tag,
        department=current_user.department,
        pointsScore=current_user.points_score,
        streakDays=current_user.streak_days,
        badgeType=current_user.badge_type
    )


@router.post("/switch-role", response_model=UserResponse)
async def switch_role(
    req: RoleSwitchRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    target = req.targetRole
    if not target:
        target = "Tutor" if current_user.role == "Learner" else "Learner"
    
    current_user.role = target
    
    await db.commit()
    await db.refresh(current_user)

    return UserResponse(
        id=current_user.id,
        email=current_user.email,
        name=current_user.full_name,
        role=current_user.role,
        avatar=current_user.avatar_url,
        bio=current_user.bio,
        roleTag=current_user.role_tag,
        department=current_user.department,
        pointsScore=current_user.points_score,
        streakDays=current_user.streak_days,
        badgeType=current_user.badge_type
    )
