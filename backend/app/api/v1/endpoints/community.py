from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.core.database import get_db
from app.core.security import get_current_user, get_current_user_optional
from app.models.user import User
from app.models.community import CommunityThread, ThreadAnswer
from app.schemas.community import (
    CommunityThreadResponse, ThreadAnswerSchema,
    ThreadCreateRequest, AnswerCreateRequest
)

router = APIRouter()

def build_thread_response(th: CommunityThread) -> CommunityThreadResponse:
    answers_list = [
        ThreadAnswerSchema(
            id=ans.id,
            author=ans.author_name,
            authorTitle=ans.author_title or "Learner",
            isDignitary=ans.is_dignitary,
            avatar=ans.avatar_url or "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
            content=ans.content,
            upvotes=ans.upvotes,
            timeAgo=ans.time_ago
        )
        for ans in th.answers
    ]
    
    return CommunityThreadResponse(
        id=th.id,
        author=th.author_name,
        authorRole=th.author_role or "Learner",
        avatar=th.avatar_url or "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
        title=th.title,
        channel=th.channel,
        content=th.content,
        upvotes=th.upvotes,
        answersCount=len(th.answers),
        timeAgo=th.time_ago,
        resolved=th.is_resolved,
        answers=answers_list
    )


@router.get("", response_model=List[CommunityThreadResponse])
async def list_threads(
    channel: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    query = select(CommunityThread).options(
        selectinload(CommunityThread.answers)
    ).order_by(CommunityThread.created_at.desc())

    if channel and channel != "All Channels":
        query = query.where(CommunityThread.channel == channel)
    if search:
        query = query.where(CommunityThread.title.ilike(f"%{search}%"))

    result = await db.execute(query)
    threads = result.scalars().all()
    return [build_thread_response(th) for th in threads]


@router.post("", response_model=CommunityThreadResponse)
async def create_thread(
    req: ThreadCreateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    thread = CommunityThread(
        author_id=current_user.id,
        author_name=current_user.full_name,
        author_role=current_user.role_tag or current_user.role,
        avatar_url=current_user.avatar_url,
        title=req.title,
        channel=req.channel,
        content=req.content,
        time_ago="Just now"
    )
    db.add(thread)
    await db.commit()

    query = select(CommunityThread).options(selectinload(CommunityThread.answers)).where(CommunityThread.id == thread.id)
    res = await db.execute(query)
    th = res.scalars().first()
    return build_thread_response(th)


@router.post("/{thread_id}/answers", response_model=CommunityThreadResponse)
async def create_answer(
    thread_id: str,
    req: AnswerCreateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    query = select(CommunityThread).options(selectinload(CommunityThread.answers)).where(CommunityThread.id == thread_id)
    res = await db.execute(query)
    thread = res.scalars().first()

    if not thread:
        raise HTTPException(status_code=404, detail="Thread not found")

    is_dig = (current_user.role == "Tutor")
    ans = ThreadAnswer(
        thread_id=thread.id,
        author_id=current_user.id,
        author_name=current_user.full_name,
        author_title=current_user.role_tag or (f"{current_user.role} / Instructor" if is_dig else "Learner"),
        avatar_url=current_user.avatar_url,
        is_dignitary=is_dig,
        content=req.content,
        time_ago="Just now"
    )
    db.add(ans)
    await db.commit()

    # Reload thread
    res = await db.execute(query)
    updated_thread = res.scalars().first()
    return build_thread_response(updated_thread)


@router.post("/{thread_id}/upvote")
async def upvote_thread(
    thread_id: str,
    db: AsyncSession = Depends(get_db)
):
    stmt = select(CommunityThread).where(CommunityThread.id == thread_id)
    res = await db.execute(stmt)
    th = res.scalars().first()
    if not th:
        raise HTTPException(status_code=404, detail="Thread not found")
    
    th.upvotes += 1
    await db.commit()
    return {"upvotes": th.upvotes}


@router.post("/answers/{answer_id}/upvote")
async def upvote_answer(
    answer_id: str,
    db: AsyncSession = Depends(get_db)
):
    stmt = select(ThreadAnswer).where(ThreadAnswer.id == answer_id)
    res = await db.execute(stmt)
    ans = res.scalars().first()
    if not ans:
        raise HTTPException(status_code=404, detail="Answer not found")

    ans.upvotes += 1
    await db.commit()
    return {"upvotes": ans.upvotes}


@router.post("/{thread_id}/resolve")
async def resolve_thread(
    thread_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(CommunityThread).where(CommunityThread.id == thread_id)
    res = await db.execute(stmt)
    th = res.scalars().first()
    if not th:
        raise HTTPException(status_code=404, detail="Thread not found")

    th.is_resolved = True
    await db.commit()
    return {"resolved": True}
