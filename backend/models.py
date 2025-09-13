from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

# Personal Information Models
class SocialLinks(BaseModel):
    linkedin: str
    github: str
    leetcode: str

class InstagramLinks(BaseModel):
    cskstory: str
    testcricket: str

class PersonalInfo(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    title: str
    email: str
    headshot: str
    resume: str
    social: SocialLinks
    instagram: InstagramLinks
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class PersonalInfoUpdate(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    email: Optional[str] = None
    headshot: Optional[str] = None
    resume: Optional[str] = None
    social: Optional[SocialLinks] = None
    instagram: Optional[InstagramLinks] = None

# Work Experience Models
class WorkExperience(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    company: str
    period: str
    description: str
    achievements: List[str]
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class WorkExperienceCreate(BaseModel):
    title: str
    company: str
    period: str
    description: str
    achievements: List[str]
    order: int = 0

class WorkExperienceUpdate(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    period: Optional[str] = None
    description: Optional[str] = None
    achievements: Optional[List[str]] = None
    order: Optional[int] = None

# Project Models
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    technologies: List[str]
    github: Optional[str] = None
    demo: Optional[str] = None
    video_url: Optional[str] = None
    featured: bool = False
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProjectCreate(BaseModel):
    title: str
    description: str
    technologies: List[str]
    github: Optional[str] = None
    demo: Optional[str] = None
    video_url: Optional[str] = None
    featured: bool = False
    order: int = 0

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    technologies: Optional[List[str]] = None
    github: Optional[str] = None
    demo: Optional[str] = None
    video_url: Optional[str] = None
    featured: Optional[bool] = None
    order: Optional[int] = None

# Skills Models
class Skill(BaseModel):
    name: str
    level: int

class Skills(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    programming: List[Skill]
    frameworks: List[Skill]
    tools: List[Skill]
    databases: List[Skill]
    cloud: List[Skill]
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class SkillsUpdate(BaseModel):
    programming: Optional[List[Skill]] = None
    frameworks: Optional[List[Skill]] = None
    tools: Optional[List[Skill]] = None
    databases: Optional[List[Skill]] = None
    cloud: Optional[List[Skill]] = None

# About Models
class Highlight(BaseModel):
    number: str
    label: str

class About(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    bio: str
    highlights: List[Highlight]
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class AboutUpdate(BaseModel):
    bio: Optional[str] = None
    highlights: Optional[List[Highlight]] = None

# Contact Models
class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    submitted_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "new"

class ContactSubmissionCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str