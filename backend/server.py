from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from datetime import datetime
from typing import List, Optional

# Import models and database
from models import (
    PersonalInfo, PersonalInfoUpdate, WorkExperience, WorkExperienceCreate, WorkExperienceUpdate,
    Project, ProjectCreate, ProjectUpdate, Skills, SkillsUpdate, About, AboutUpdate,
    ContactSubmission, ContactSubmissionCreate
)
from database import (
    personal_info_collection, work_experience_collection, projects_collection,
    skills_collection, about_collection, contact_submissions_collection, init_database
)
from seed_data import seed_database

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'portfolio_db')]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Personal Information Endpoints
@api_router.get("/personal-info", response_model=PersonalInfo)
async def get_personal_info():
    """Get personal information"""
    personal_info = await personal_info_collection.find_one()
    if not personal_info:
        raise HTTPException(status_code=404, detail="Personal information not found")
    return PersonalInfo(**personal_info)

@api_router.put("/personal-info", response_model=PersonalInfo)
async def update_personal_info(update_data: PersonalInfoUpdate):
    """Update personal information"""
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await personal_info_collection.update_one(
        {}, {"$set": update_dict}, upsert=True
    )
    
    updated_info = await personal_info_collection.find_one()
    return PersonalInfo(**updated_info)

# Work Experience Endpoints
@api_router.get("/work-experience", response_model=List[WorkExperience])
async def get_work_experience():
    """Get all work experience entries"""
    experiences = await work_experience_collection.find().sort("order", 1).to_list(100)
    return [WorkExperience(**exp) for exp in experiences]

@api_router.post("/work-experience", response_model=WorkExperience)
async def create_work_experience(experience: WorkExperienceCreate):
    """Create new work experience entry"""
    exp_dict = experience.dict()
    exp_obj = WorkExperience(**exp_dict)
    await work_experience_collection.insert_one(exp_obj.dict())
    return exp_obj

@api_router.put("/work-experience/{exp_id}", response_model=WorkExperience)
async def update_work_experience(exp_id: str, update_data: WorkExperienceUpdate):
    """Update work experience entry"""
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await work_experience_collection.update_one(
        {"id": exp_id}, {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Work experience not found")
    
    updated_exp = await work_experience_collection.find_one({"id": exp_id})
    return WorkExperience(**updated_exp)

@api_router.delete("/work-experience/{exp_id}")
async def delete_work_experience(exp_id: str):
    """Delete work experience entry"""
    result = await work_experience_collection.delete_one({"id": exp_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Work experience not found")
    return {"message": "Work experience deleted successfully"}

# Projects Endpoints
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    """Get all projects"""
    projects = await projects_collection.find().sort("order", 1).to_list(100)
    return [Project(**project) for project in projects]

@api_router.post("/projects", response_model=Project)
async def create_project(project: ProjectCreate):
    """Create new project"""
    project_dict = project.dict()
    project_obj = Project(**project_dict)
    await projects_collection.insert_one(project_obj.dict())
    return project_obj

@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, update_data: ProjectUpdate):
    """Update project"""
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await projects_collection.update_one(
        {"id": project_id}, {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    
    updated_project = await projects_collection.find_one({"id": project_id})
    return Project(**updated_project)

@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    """Delete project"""
    result = await projects_collection.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted successfully"}

# Skills Endpoints
@api_router.get("/skills", response_model=Skills)
async def get_skills():
    """Get skills"""
    skills = await skills_collection.find_one()
    if not skills:
        raise HTTPException(status_code=404, detail="Skills not found")
    return Skills(**skills)

@api_router.put("/skills", response_model=Skills)
async def update_skills(update_data: SkillsUpdate):
    """Update skills"""
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await skills_collection.update_one(
        {}, {"$set": update_dict}, upsert=True
    )
    
    updated_skills = await skills_collection.find_one()
    return Skills(**updated_skills)

# About Endpoints
@api_router.get("/about", response_model=About)
async def get_about():
    """Get about information"""
    about = await about_collection.find_one()
    if not about:
        raise HTTPException(status_code=404, detail="About information not found")
    return About(**about)

@api_router.put("/about", response_model=About)
async def update_about(update_data: AboutUpdate):
    """Update about information"""
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    update_dict["updated_at"] = datetime.utcnow()
    
    result = await about_collection.update_one(
        {}, {"$set": update_dict}, upsert=True
    )
    
    updated_about = await about_collection.find_one()
    return About(**updated_about)

# Contact Endpoints
@api_router.post("/contact", response_model=ContactSubmission)
async def create_contact_submission(submission: ContactSubmissionCreate):
    """Create contact form submission"""
    submission_dict = submission.dict()
    submission_obj = ContactSubmission(**submission_dict)
    await contact_submissions_collection.insert_one(submission_obj.dict())
    return submission_obj

@api_router.get("/contact-submissions", response_model=List[ContactSubmission])
async def get_contact_submissions():
    """Get all contact form submissions (admin only)"""
    submissions = await contact_submissions_collection.find().sort("submitted_at", -1).to_list(100)
    return [ContactSubmission(**sub) for sub in submissions]

# Legacy endpoint for compatibility
@api_router.get("/")
async def root():
    return {"message": "Portfolio API is running"}

# Include the router in the main app
app.include_router(api_router)

# === ADD THE NEW IMPORTS AND FUNCTION HERE ===

from starlette.responses import FileResponse
from pathlib import Path

# Serve static frontend files
@app.get("/{full_path:path}")
async def serve_frontend(full_path: str):
    """Serve the React frontend application"""
    # Define the path to the built frontend files
    dist_dir = Path("static")
    file_path = dist_dir / full_path

    # If the requested path is a directory or the root, serve index.html
    if not full_path or full_path.endswith('/'):
        file_path = dist_dir / "index.html"
    
    # If the file exists, return it
    if file_path.exists():
        return FileResponse(file_path)
    
    # If the file doesn't exist, fall back to index.html (for client-side routing)
    return FileResponse(dist_dir / "index.html")

# === END OF NEW CODE ===

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db():
    """Initialize database on startup"""
    await init_database()
    await seed_database()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
