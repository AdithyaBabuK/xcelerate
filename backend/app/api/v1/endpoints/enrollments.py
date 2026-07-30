from typing import List
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.course import Course, CourseModule, Lesson
from app.models.enrollment import Enrollment, LessonProgress, Certificate
from app.schemas.course import CourseResponse, ModuleSchema, LessonSchema, TestimonialSchema
from app.schemas.enrollment import LessonToggleRequest, CertificateResponse

router = APIRouter()

@router.get("/my-courses")
async def get_my_enrolled_courses(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(Enrollment).options(
        selectinload(Enrollment.course).options(
            selectinload(Course.learning_objectives),
            selectinload(Course.modules).selectinload(CourseModule.lessons),
            selectinload(Course.testimonials)
        ),
        selectinload(Enrollment.lesson_progresses)
    ).where(Enrollment.user_id == current_user.id)

    result = await db.execute(stmt)
    enrollments = result.scalars().all()

    enrolled_data = []
    for enr in enrollments:
        completed_lesson_ids = {lp.lesson_id for lp in enr.lesson_progresses if lp.is_completed}
        c = enr.course
        
        curriculum_list = []
        for mod in c.modules:
            lessons_list = []
            for les in mod.lessons:
                lessons_list.append(
                    LessonSchema(
                        id=les.id,
                        title=les.title,
                        duration=les.duration,
                        completed=(les.id in completed_lesson_ids),
                        video_url=les.video_url
                    )
                )
            curriculum_list.append(ModuleSchema(moduleTitle=mod.module_title, lessons=lessons_list))

        c_resp = CourseResponse(
            id=c.id,
            title=c.title,
            category=c.category,
            level=c.level,
            rating=c.rating,
            reviewsCount=c.reviews_count,
            enrolled=f"{c.enrolled_count:,}" if c.enrolled_count else "0",
            duration=c.duration,
            price=c.price,
            originalPrice=c.original_price,
            instructor=c.instructor_name or "Xcelerate Instructor",
            instructorTitle=c.instructor_title or "",
            instructorAvatar=c.instructor_avatar or "",
            banner=c.banner_url or "",
            description=c.description or "",
            learningObjectives=[o.objective_text for o in c.learning_objectives],
            curriculum=curriculum_list,
            testimonials=[
                TestimonialSchema(
                    id=t.id, name=t.user_name, role=t.user_role or "",
                    avatar=t.avatar_url or "", content=t.content
                ) for t in c.testimonials
            ]
        )

        enrolled_data.append({
            "id": enr.id,
            "courseId": c.id,
            "progressPercentage": enr.progress_percentage,
            "isCompleted": enr.is_completed,
            "course": c_resp
        })

    return enrolled_data


@router.post("/{course_id}/lessons/toggle")
async def toggle_lesson_completion(
    course_id: str,
    req: LessonToggleRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(Enrollment).options(
        selectinload(Enrollment.lesson_progresses)
    ).where(
        Enrollment.user_id == current_user.id,
        Enrollment.course_id == course_id
    )
    result = await db.execute(stmt)
    enrollment = result.scalars().first()

    if not enrollment:
        # Create auto-enrollment if none exists
        enrollment = Enrollment(user_id=current_user.id, course_id=course_id, progress_percentage=0)
        db.add(enrollment)
        await db.flush()

    existing_lp = next((lp for lp in enrollment.lesson_progresses if lp.lesson_id == req.lesson_id), None)
    if existing_lp:
        existing_lp.is_completed = req.completed
    else:
        new_lp = LessonProgress(enrollment_id=enrollment.id, lesson_id=req.lesson_id, is_completed=req.completed)
        db.add(new_lp)
    
    # Calculate new overall course percentage
    course_stmt = select(Course).options(
        selectinload(Course.modules).selectinload(CourseModule.lessons)
    ).where(Course.id == course_id)
    c_res = await db.execute(course_stmt)
    course = c_res.scalars().first()

    total_lessons = sum(len(m.lessons) for m in course.modules) if course else 1
    total_lessons = max(total_lessons, 1)

    all_lps_stmt = select(LessonProgress).where(
        LessonProgress.enrollment_id == enrollment.id,
        LessonProgress.is_completed == True
    )
    all_lps_res = await db.execute(all_lps_stmt)
    completed_count = len(all_lps_res.scalars().all())

    new_percentage = min(100, int((completed_count / total_lessons) * 100))
    enrollment.progress_percentage = new_percentage
    if new_percentage >= 100:
        enrollment.is_completed = True
        enrollment.completed_at = datetime.now(timezone.utc)

    await db.commit()
    return {
        "success": True,
        "lessonId": req.lesson_id,
        "completed": req.completed,
        "progressPercentage": new_percentage,
        "isCompleted": enrollment.is_completed
    }


@router.get("/certificates", response_model=List[CertificateResponse])
async def get_my_certificates(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(Certificate).where(Certificate.user_id == current_user.id)
    result = await db.execute(stmt)
    certs = result.scalars().all()
    return certs
