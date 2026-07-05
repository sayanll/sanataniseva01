# pyrefly: ignore [missing-import]
from motor.motor_asyncio import AsyncIOMotorClient
from app.config import MONGO_URI, DB_NAME

client: AsyncIOMotorClient = None


async def connect_db():
    global client
    client = AsyncIOMotorClient(MONGO_URI)
    print(f"✅ Connected to MongoDB — database: {DB_NAME}")


async def close_db():
    if client:
        client.close()
        print("🔌 MongoDB connection closed")


def get_db():
    return client[DB_NAME]
