import logging
import json
from typing import Any, Optional
from app.core.config import settings

logger = logging.getLogger("xcelerate.redis")

try:
    import redis.asyncio as aioredis
except ImportError:
    aioredis = None


class CacheManager:
    def __init__(self):
        self.redis_client: Optional[Any] = None
        self._memory_cache = {}

    async def init(self):
        if aioredis is None:
            logger.info("redis package not installed. Using in-memory cache.")
            return
        try:
            self.redis_client = aioredis.from_url(
                settings.REDIS_URL, 
                encoding="utf-8", 
                decode_responses=True,
                socket_connect_timeout=1.5
            )
            await self.redis_client.ping()
            logger.info("Connected to Redis server successfully.")
        except Exception as e:
            logger.warning(f"Redis unavailable ({e}). Using in-memory fallback cache.")
            self.redis_client = None


    async def get(self, key: str) -> Optional[Any]:
        if self.redis_client:
            try:
                data = await self.redis_client.get(key)
                return json.loads(data) if data else None
            except Exception:
                pass
        data = self._memory_cache.get(key)
        return json.loads(data) if data else None

    async def set(self, key: str, value: Any, ttl: int = 300):
        val_str = json.dumps(value)
        if self.redis_client:
            try:
                await self.redis_client.set(key, val_str, ex=ttl)
                return
            except Exception:
                pass
        self._memory_cache[key] = val_str

    async def delete(self, key: str):
        if self.redis_client:
            try:
                await self.redis_client.delete(key)
                return
            except Exception:
                pass
        self._memory_cache.pop(key, None)

cache = CacheManager()
