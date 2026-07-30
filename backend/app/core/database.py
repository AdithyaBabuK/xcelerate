import logging
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base
from app.core.config import settings

logger = logging.getLogger("xcelerate.database")

# Declarative Base for models
Base = declarative_base()

db_url = settings.DATABASE_URL
engine = None
AsyncSessionLocal = None

def init_db_engine():
    global engine, AsyncSessionLocal, db_url
    try:
        if db_url.startswith("sqlite"):
            engine = create_async_engine(
                db_url,
                echo=False,
                future=True,
                connect_args={"check_same_thread": False}
            )
        else:
            engine = create_async_engine(
                db_url,
                echo=False,
                future=True,
                pool_size=20,
                max_overflow=10,
                pool_pre_ping=True
            )
        AsyncSessionLocal = async_sessionmaker(
            bind=engine,
            class_=AsyncSession,
            expire_on_commit=False,
            autoflush=False
        )
    except Exception as e:
        logger.warning(f"Primary DB init error ({e}). Attempting SQLite fallback.")
        try:
            db_url = settings.SQLITE_FALLBACK_URL
            engine = create_async_engine(
                db_url,
                echo=False,
                future=True,
                connect_args={"check_same_thread": False}
            )
            AsyncSessionLocal = async_sessionmaker(
                bind=engine,
                class_=AsyncSession,
                expire_on_commit=False,
                autoflush=False
            )
        except Exception as fallback_err:
            logger.error(f"Fallback DB initialization failed: {fallback_err}")

init_db_engine()


async def get_db():
    """Dependency for obtaining an async DB session"""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
