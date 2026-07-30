import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import engine, Base
from app.core.redis import cache
from app.api.v1.router import api_router
from app.seed import seed_data

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("xcelerate.main")

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing Xcelerate LMS Backend...")
    # Initialize DB schema & Seed data
    try:
        await seed_data()
    except Exception as e:
        logger.error(f"Error during startup data seeding: {e}")
    
    # Initialize Redis
    await cache.init()
    
    yield
    
    logger.info("Shutting down Xcelerate LMS Backend...")
    await engine.dispose()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Router
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
async def root():
    return {
        "status": "online",
        "system": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
