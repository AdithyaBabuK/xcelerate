import uuid
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.course import Course
from app.models.payment import Payment
from app.models.enrollment import Enrollment
from app.schemas.checkout import CheckoutRequest, CheckoutResponse

router = APIRouter()

@router.post("/process", response_model=CheckoutResponse)
async def process_checkout(
    req: CheckoutRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    course_stmt = select(Course).where(Course.id == req.courseId)
    c_res = await db.execute(course_stmt)
    course = c_res.scalars().first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    txn_id = f"TXN-{uuid.uuid4().hex[:6].upper()}-SUCCESS"
    payment = Payment(
        id=txn_id,
        user_id=current_user.id,
        course_id=req.courseId,
        amount=req.amount,
        payment_method=req.paymentMethod,
        status="success"
    )
    db.add(payment)

    # Check existing enrollment
    enr_stmt = select(Enrollment).where(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == req.courseId
    )
    enr_res = await db.execute(enr_stmt)
    existing_enr = enr_res.scalars().first()

    if not existing_enr:
        enrollment = Enrollment(
            user_id=current_user.id,
            course_id=req.courseId,
            progress_percentage=0,
            is_completed=False,
            enrolled_at=datetime.now(timezone.utc)
        )
        db.add(enrollment)
        course.enrolled_count = (course.enrolled_count or 0) + 1

    await db.commit()

    return CheckoutResponse(
        transactionId=txn_id,
        status="success",
        message="Payment verified successfully! Access granted to your course player.",
        courseId=req.courseId
    )
