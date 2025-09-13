"""Seed the database with initial data from mock data"""
from database import (
    personal_info_collection, work_experience_collection, 
    projects_collection, skills_collection, about_collection
)
from models import PersonalInfo, WorkExperience, Project, Skills, About, Highlight, Skill, SocialLinks, InstagramLinks

async def seed_database():
    """Seed database with initial portfolio data"""
    
    # Check if data already exists
    if await personal_info_collection.find_one():
        print("Database already seeded, skipping...")
        return
    
    # Personal Information
    personal_info = PersonalInfo(
        name="Amaan Ahmed",
        title="AI Automation Engineer & Full Stack Developer",
        email="amaanahmed.4104@gmail.com",
        headshot="https://customer-assets.emergentagent.com/job_portfolio-amaan/artifacts/1ps0xf4o_Potrait.png",
        resume="https://customer-assets.emergentagent.com/job_portfolio-amaan/artifacts/fvyoz37z_Amaan_Ahmed_resume%20%286%29.pdf",
        social=SocialLinks(
            linkedin="https://www.linkedin.com/in/amaan-ahmed-578560293/",
            github="https://github.com/Amaan41",
            leetcode="https://leetcode.com/u/Amaan41/"
        ),
        instagram=InstagramLinks(
            cskstory="https://www.instagram.com/thecskstory/",
            testcricket="https://www.instagram.com/testcricketsaga/"
        )
    )
    await personal_info_collection.insert_one(personal_info.dict())
    
    # Work Experience
    work_experiences = [
        WorkExperience(
            title="Freelance AI Automation Engineer",
            company="Self-Employed",
            period="July 2025 - Present",
            description="Specializing in creating intelligent automation workflows using n8n, API integrations, and custom solutions for clients across various industries.",
            achievements=[
                "Currently developing automation workflows for improved business efficiency",
                "Working on complex API integrations for seamless data flow",
                "Focusing on custom automation solutions with high reliability"
            ],
            order=1
        ),
        WorkExperience(
            title="Hyperledger Intern",
            company="Hyperledger Foundation",
            period="June - July 2025",
            description="Worked on a batch accelerator for Hyperledger Fabric, significantly reducing transaction latency by batch-endorsing transactions with identical chaincode.",
            achievements=[
                "Developed batch accelerator reducing transaction latency significantly",
                "Implemented batch-endorsing for transactions with identical chaincode",
                "Gained expertise in Hyperledger Fabric and blockchain optimization"
            ],
            order=2
        ),
        WorkExperience(
            title="Content Creator",
            company="Social Media",
            period="2020 - Present",
            description="Managing and growing Instagram pages focused on cricket and career guidance, building engaged communities.",
            achievements=[
                "Grew Instagram pages to 100K+ combined followers",
                "Created engaging content with high engagement rates",
                "Developed social media strategies and content calendars"
            ],
            order=3
        )
    ]
    
    for exp in work_experiences:
        await work_experience_collection.insert_one(exp.dict())
    
    # Projects
    projects = [
        Project(
            title="n8n Workflow Automation Demo",
            description="Advanced automation workflow demonstrating complex API integrations, data processing, and intelligent decision-making capabilities using n8n platform.",
            technologies=["n8n", "API Integration", "Automation", "Webhooks"],
            video_url="https://www.youtube.com/watch?v=_0xml9uUnpo",
            featured=True,
            order=1
        ),
        Project(
            title="Social Media Insights",
            description="A MySQL-based database project providing content creators with comprehensive audience insights and detailed follower demographics analysis.",
            technologies=["MySQL", "Python", "Data Analysis", "Dashboard"],
            github="https://github.com/AnkitArjunag/DBMS",
            featured=False,
            order=2
        ),
        Project(
            title="Distributed Systems Cluster Simulator",
            description="Flask-based cluster management system featuring heartbeat monitoring, intelligent pod scheduling, and real-time web interface for node management.",
            technologies=["Flask", "Python", "Distributed Systems", "WebSockets"],
            github="https://github.com/AnkitArjunag/Distributed-Cluster-System-Framework",
            featured=False,
            order=3
        ),
        Project(
            title="Decentralized Real Estate",
            description="Web 3.0 approach to property ownership management and fractional investment using blockchain technology and smart contracts.",
            technologies=["Blockchain", "Smart Contracts", "Web3", "React"],
            github="https://github.com/Amaan41/PropertyTokenization",
            featured=False,
            order=4
        ),
        Project(
            title="Bug Management System",
            description="Full-stack web application for reporting, assigning, and managing bugs with comprehensive workflow management built using Spring Boot.",
            technologies=["Spring Boot", "Java", "MySQL", "React"],
            github="https://github.com/Amaan41/BugTracker",
            featured=False,
            order=5
        ),
        Project(
            title="Spotify Trends Analysis",
            description="Real-time music trends analysis system using Kafka-Spark for live streaming and batch processing of user listening patterns.",
            technologies=["Kafka", "Apache Spark", "Python", "Real-time Analytics"],
            github="https://github.com/Amaan41/music_trends",
            featured=False,
            order=6
        )
    ]
    
    for project in projects:
        await projects_collection.insert_one(project.dict())
    
    # Skills
    skills = Skills(
        programming=[
            Skill(name="Python", level=90),
            Skill(name="JavaScript", level=85),
            Skill(name="Java", level=80),
            Skill(name="TypeScript", level=75),
            Skill(name="SQL", level=85)
        ],
        frameworks=[
            Skill(name="React", level=85),
            Skill(name="Node.js", level=80),
            Skill(name="Spring Boot", level=80),
            Skill(name="Flask", level=85),
            Skill(name="Express.js", level=75)
        ],
        tools=[
            Skill(name="n8n", level=95),
            Skill(name="Docker", level=80),
            Skill(name="Git", level=90),
            Skill(name="Apache Kafka", level=75),
            Skill(name="Apache Spark", level=70)
        ],
        databases=[
            Skill(name="MySQL", level=85),
            Skill(name="MongoDB", level=80),
            Skill(name="PostgreSQL", level=75),
            Skill(name="Redis", level=70)
        ],
        cloud=[
            Skill(name="AWS", level=75),
            Skill(name="Google Cloud", level=70),
            Skill(name="Docker", level=80),
            Skill(name="Kubernetes", level=65)
        ]
    )
    await skills_collection.insert_one(skills.dict())
    
    # About
    about = About(
        bio="Passionate AI Automation Engineer and Full Stack Developer with expertise in building intelligent workflows and scalable web applications. I specialize in creating seamless automation solutions using cutting-edge technologies like n8n, while also developing robust full-stack applications. My experience spans from blockchain development during my Hyperledger internship to managing successful social media content creation.",
        highlights=[
            Highlight(number="6+", label="Full Stack Projects"),
            Highlight(number="100K+", label="Social Media Reach"),
            Highlight(number="2+", label="Years Content Creation")
        ]
    )
    await about_collection.insert_one(about.dict())
    
    print("Database seeded successfully with initial portfolio data!")