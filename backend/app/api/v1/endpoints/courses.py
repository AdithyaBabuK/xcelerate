from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from sqlalchemy.orm import selectinload

from app.core.database import get_db
from app.core.security import get_current_user, get_current_user_optional
from app.models.user import User
from app.models.course import Course, CourseLearningObjective, CourseModule, Lesson, CourseTestimonial, CourseBookmark
from app.schemas.course import CourseResponse, CourseCreate, ModuleSchema, LessonSchema, TestimonialSchema

router = APIRouter()

def build_course_response(c: Course, user_bookmarks: set = None) -> CourseResponse:
    learning_objs = [obj.objective_text for obj in c.learning_objectives]
    
    curriculum_list = []
    for mod in c.modules:
        lessons_list = [
            LessonSchema(
                id=les.id,
                title=les.title,
                duration=les.duration,
                completed=False,
                video_url=les.video_url
            )
            for les in mod.lessons
        ]
        curriculum_list.append(
            ModuleSchema(
                moduleTitle=mod.module_title,
                lessons=lessons_list
            )
        )
    
    testimonials_list = [
        TestimonialSchema(
            id=t.id,
            name=t.user_name,
            role=t.user_role or "",
            avatar=t.avatar_url or "",
            content=t.content
        )
        for t in c.testimonials
    ]

    return CourseResponse(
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
        instructor=c.instructor_name or (c.instructor.full_name if c.instructor else "Xcelerate Instructor"),
        instructorTitle=c.instructor_title or "",
        instructorAvatar=c.instructor_avatar or "",
        banner=c.banner_url or "",
        description=c.description or "",
        learningObjectives=learning_objs,
        curriculum=curriculum_list,
        testimonials=testimonials_list
    )


@router.get("", response_model=List[CourseResponse])
async def list_courses(
    category: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    level: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    query = select(Course).options(
        selectinload(Course.learning_objectives),
        selectinload(Course.modules).selectinload(CourseModule.lessons),
        selectinload(Course.testimonials),
        selectinload(Course.instructor)
    ).where(Course.is_published == True)

    if category and category != "All":
        query = query.where(Course.category == category)
    if level and level != "All Levels":
        query = query.where(Course.level == level)
    if search:
        query = query.where(Course.title.ilike(f"%{search}%"))

    result = await db.execute(query)
    courses = result.scalars().all()
    
    return [build_course_response(c) for c in courses]


@router.get("/{course_id}", response_model=CourseResponse)
async def get_course_detail(course_id: str, db: AsyncSession = Depends(get_db)):
    query = select(Course).options(
        selectinload(Course.learning_objectives),
        selectinload(Course.modules).selectinload(CourseModule.lessons),
        selectinload(Course.testimonials),
        selectinload(Course.instructor)
    ).where(Course.id == course_id)

    result = await db.execute(query)
    course = result.scalars().first()
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    return build_course_response(course)


@router.post("/{course_id}/bookmark")
async def toggle_bookmark(
    course_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(CourseBookmark).where(
        CourseBookmark.user_id == current_user.id,
        CourseBookmark.course_id == course_id
    )
    result = await db.execute(stmt)
    existing = result.scalars().first()

    if existing:
        await db.delete(existing)
        is_bookmarked = False
    else:
        new_bm = CourseBookmark(user_id=current_user.id, course_id=course_id)
        db.add(new_bm)
        is_bookmarked = True

    await db.commit()
    return {"saved": is_bookmarked, "courseId": course_id}


@router.get("/bookmarks/my-bookmarks", response_model=List[str])
async def get_my_bookmarks(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    stmt = select(CourseBookmark.course_id).where(CourseBookmark.user_id == current_user.id)
    result = await db.execute(stmt)
    return list(result.scalars().all())


@router.post("", response_model=CourseResponse)
async def create_course(
    course_in: CourseCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    new_course = Course(
        title=course_in.title,
        category=course_in.category,
        level=course_in.level,
        duration=course_in.duration,
        price=course_in.price,
        original_price=course_in.originalPrice,
        banner_url=course_in.banner,
        description=course_in.description,
        instructor_id=current_user.id,
        instructor_name=current_user.full_name,
        instructor_title=current_user.role_tag or f"{current_user.role} @ Xcelerate",
        instructor_avatar=current_user.avatar_url
    )
    db.add(new_course)
    await db.flush()

    for idx, obj in enumerate(course_in.learningObjectives):
        db.add(CourseLearningObjective(course_id=new_course.id, objective_text=obj, order_index=idx))

    for m_idx, mod_in in enumerate(course_in.curriculum):
        mod = CourseModule(course_id=new_course.id, module_title=mod_in.moduleTitle, order_index=m_idx)
        db.add(mod)
        await db.flush()
        
        for l_idx, les_in in enumerate(mod_in.lessons):
            db.add(Lesson(
                module_id=mod.id,
                title=les_in.title,
                duration=les_in.duration,
                video_url=les_in.video_url,
                order_index=l_idx
            ))

    await db.commit()
    
    # Reload course
    query = select(Course).options(
        selectinload(Course.learning_objectives),
        selectinload(Course.modules).selectinload(CourseModule.lessons),
        selectinload(Course.testimonials),
        selectinload(Course.instructor)
    ).where(Course.id == new_course.id)
    res = await db.execute(query)
    c = res.scalars().first()
    return build_course_response(c)
