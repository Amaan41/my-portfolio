from motor.motor_asyncio import AsyncIOMotorClient
import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
db_name = os.environ.get('DB_NAME', 'portfolio_db')

client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

# Collections
personal_info_collection = db.personal_info
work_experience_collection = db.work_experience
projects_collection = db.projects
skills_collection = db.skills
about_collection = db.about
contact_submissions_collection = db.contact_submissions

async def init_database():
    """Initialize database with indexes and seed data if needed"""
    try:
        # Create indexes for better performance
        await work_experience_collection.create_index("order")
        await projects_collection.create_index("order")
        await projects_collection.create_index("featured")
        await contact_submissions_collection.create_index("submitted_at")
        
        print("Database initialized successfully")
    except Exception as e:
        print(f"Error initializing database: {e}")

async def close_database():
    """Close database connection"""
    client.close()