import asyncio
import logging
from sqlalchemy import select
from app.core.database import AsyncSessionLocal, engine, Base
from app.core.security import get_password_hash
from app.models.user import User
from app.models.course import Course, CourseLearningObjective, CourseModule, Lesson, CourseTestimonial
from app.models.enrollment import Enrollment, LessonProgress, Certificate
from app.models.community import CommunityThread, ThreadAnswer

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("xcelerate.seed")

async def seed_data():
    logger.info("Initializing database tables...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as db:
        # Check if users already seeded
        res = await db.execute(select(User).limit(1))
        if res.scalars().first():
            logger.info("Database already seeded. Skipping.")
            return

        logger.info("Seeding initial Users, Leaderboard Candidates & Tutors...")
        
        # Default Learner
        alex = User(
            id="u-alex",
            email="alex.johnson@xcelerate.edu",
            password_hash=get_password_hash("password123"),
            full_name="Alex Johnson",
            role="Learner",
            avatar_url="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
            points_score=9150,
            streak_days=28,
            badge_type="standard",
            courses_completed_count=16,
            recent_achievement="Completed Advanced Tailwind & Motion Animations"
        )
        db.add(alex)

        # Default Tutor
        david = User(
            id="u-david",
            email="david.reynolds@xcelerate.edu",
            password_hash=get_password_hash("password123"),
            full_name="Dr. David Reynolds",
            role="Tutor",
            role_tag="⚡ AI & ML Lead",
            department="Artificial Intelligence",
            avatar_url="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
            bio="Expert in Generative AI, Neural Networks, and deep learning pipelines with over 10 years of industry experience."
        )
        db.add(david)

        sarah = User(
            id="u-sarah",
            email="sarah.jenkins@xcelerate.edu",
            password_hash=get_password_hash("password123"),
            full_name="Sarah Jenkins",
            role="Tutor",
            role_tag="🚀 Web Architecture",
            department="Frontend Engineering",
            avatar_url="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
        )
        db.add(sarah)

        aneeta = User(
            id="u-aneeta",
            email="aneeta.manuel@xcelerate.edu",
            password_hash=get_password_hash("password123"),
            full_name="Aneeta Manuel",
            role="Tutor",
            role_tag="♡ UI/UX Dep",
            department="UI/UX & Product Design",
            avatar_url="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        )
        db.add(aneeta)

        # Top Candidates for Leaderboard
        sofia = User(
            id="c1",
            email="sofia.chen@xcelerate.edu",
            password_hash=get_password_hash("password123"),
            full_name="Sofia Chen",
            role="Learner",
            role_tag="Full Stack AI Engineer",
            avatar_url="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
            points_score=9940,
            streak_days=45,
            badge_type="gold",
            courses_completed_count=24,
            recent_achievement="Mastered Neural Architecture Search & React 19"
        )
        db.add(sofia)

        marcus = User(
            id="c2",
            email="marcus.vance@xcelerate.edu",
            password_hash=get_password_hash("password123"),
            full_name="Marcus Vance",
            role="Learner",
            role_tag="Cloud Architect & DevOps",
            avatar_url="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
            points_score=9680,
            streak_days=38,
            badge_type="silver",
            courses_completed_count=21,
            recent_achievement="Completed Kubernetes & Microservices Certification"
        )
        db.add(marcus)

        leo = User(
            id="c3",
            email="leo.thorne@xcelerate.edu",
            password_hash=get_password_hash("password123"),
            full_name="Leo Thorne",
            role="Learner",
            role_tag="Data Science Lead",
            avatar_url="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
            points_score=9420,
            streak_days=31,
            badge_type="bronze",
            courses_completed_count=19,
            recent_achievement="Top Performer in Machine Learning Bootcamp"
        )
        db.add(leo)

        await db.flush()

        logger.info("Seeding Course Catalog...")
        
        # Course 1
        c1 = Course(
            id="course-1",
            title="Generative AI & LLM Systems Design",
            category="Artificial Intelligence",
            level="Advanced",
            rating=4.9,
            reviews_count=342,
            enrolled_count=4250,
            duration="12 Weeks",
            price=199.0,
            original_price=299.0,
            instructor_id=david.id,
            instructor_name="Dr. David Reynolds",
            instructor_title="AI & ML Lead @ Xcelerate",
            instructor_avatar=david.avatar_url,
            banner_url="https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800",
            description="Master large language model orchestration, fine-tuning LLaMA & GPT models, RAG pipelines, vector storage with Pinecone, and agentic workflows."
        )
        db.add(c1)
        await db.flush()

        db.add(CourseLearningObjective(course_id=c1.id, objective_text="Build end-to-end RAG architecture with LangChain and LlamaIndex", order_index=0))
        db.add(CourseLearningObjective(course_id=c1.id, objective_text="Fine-tune open-source LLMs using LoRA and QLoRA quantization", order_index=1))
        db.add(CourseLearningObjective(course_id=c1.id, objective_text="Deploy low-latency AI microservices on Kubernetes", order_index=2))
        
        mod1 = CourseModule(id="m1", course_id=c1.id, module_title="Module 1: Foundations of Generative AI & Transformers", order_index=0)
        db.add(mod1)
        await db.flush()
        db.add(Lesson(id="m1-l1", module_id=mod1.id, title="1.1 Introduction to Attention Mechanisms", duration="24 mins", order_index=0, is_free_preview=True))
        db.add(Lesson(id="m1-l2", module_id=mod1.id, title="1.2 Architecture of Transformer Encoders & Decoders", duration="35 mins", order_index=1))
        db.add(Lesson(id="m1-l3", module_id=mod1.id, title="1.3 Tokenization Strategies & Vector Embeddings", duration="18 mins", order_index=2))

        mod2 = CourseModule(id="m2", course_id=c1.id, module_title="Module 2: RAG & Vector Database Engineering", order_index=1)
        db.add(mod2)
        await db.flush()
        db.add(Lesson(id="m2-l1", module_id=mod2.id, title="2.1 Vector Indexing: HNSW vs IVF-PQ", duration="30 mins", order_index=0))
        db.add(Lesson(id="m2-l2", module_id=mod2.id, title="2.2 Advanced Chunking & Hybrid Search", duration="42 mins", order_index=1))

        # Course 2
        c2 = Course(
            id="course-2",
            title="Full Stack React 19 & Next.js Masterclass",
            category="Web Development",
            level="Intermediate",
            rating=4.95,
            reviews_count=520,
            enrolled_count=8500,
            duration="10 Weeks",
            price=149.0,
            original_price=229.0,
            instructor_id=sarah.id,
            instructor_name="Sarah Jenkins",
            instructor_title="Principal Frontend Architect",
            instructor_avatar=sarah.avatar_url,
            banner_url="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
            description="Build enterprise Next.js applications leveraging React Server Components, Server Actions, Tailwind v4, Motion, and real-time WebSockets."
        )
        db.add(c2)
        await db.flush()

        db.add(CourseLearningObjective(course_id=c2.id, objective_text="Master React 19 Server Components and useActionState", order_index=0))
        db.add(CourseLearningObjective(course_id=c2.id, objective_text="Deploy full-stack SSR/ISR applications with Edge Middleware", order_index=1))
        
        mod21 = CourseModule(id="m21", course_id=c2.id, module_title="Module 1: React 19 Paradigms & Concurrent Mode", order_index=0)
        db.add(mod21)
        await db.flush()
        db.add(Lesson(id="m21-l1", module_id=mod21.id, title="1.1 Deep Dive into Server Components", duration="20 mins", order_index=0))
        db.add(Lesson(id="m21-l2", module_id=mod21.id, title="1.2 Server Actions & Form Status Hooks", duration="28 mins", order_index=1))

        # Seed Enrolled Course & Certificates for default Alex learner
        enr1 = Enrollment(user_id=alex.id, course_id=c1.id, progress_percentage=65, is_completed=False)
        enr2 = Enrollment(user_id=alex.id, course_id=c2.id, progress_percentage=100, is_completed=True)
        db.add(enr1)
        db.add(enr2)
        await db.flush()

        db.add(LessonProgress(enrollment_id=enr1.id, lesson_id="m1-l1", is_completed=True))
        db.add(LessonProgress(enrollment_id=enr1.id, lesson_id="m1-l2", is_completed=True))

        db.add(Certificate(
            id="cert-101",
            user_id=alex.id,
            course_id=c2.id,
            course_title="Full Stack React 19 & Next.js Masterclass",
            credential_id="XCL-8849-2026",
            issue_date="July 14, 2026",
            grade="98% (Distinction)",
            instructor="Sarah Jenkins",
            badge_color="from-purple-500 to-indigo-600"
        ))

        logger.info("Seeding Community Threads...")
        th1 = CommunityThread(
            id="th-1",
            author_id=alex.id,
            author_name="Alex Richard",
            author_role="Learner",
            avatar_url=alex.avatar_url,
            title="How do you handle state re-hydration in Next.js Server Components with React 19?",
            channel="Web Development",
            content="I am building a live dashboard and noticed hydration mismatches when fetching initial state in Server Actions vs Client context. What is the recommended strategy?",
            upvotes=24,
            is_resolved=True,
            time_ago="2 hours ago"
        )
        db.add(th1)
        await db.flush()

        db.add(ThreadAnswer(
            id="ans-1",
            thread_id=th1.id,
            author_id=sarah.id,
            author_name="Sarah Jenkins",
            author_title="Tutor / Instructor",
            avatar_url=sarah.avatar_url,
            is_dignitary=True,
            content="Use `useActionState` paired with `useOptimistic`! Ensure that initial state is passed strictly as primitive JSON from the server component wrapper.",
            upvotes=18,
            time_ago="1 hour ago"
        ))

        await db.commit()
        logger.info("Seeding completed successfully!")

if __name__ == "__main__":
    asyncio.run(seed_data())
