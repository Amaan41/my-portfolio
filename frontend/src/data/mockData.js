// Mock data for Amaan Ahmed's Portfolio
export const personalInfo = {
  name: "Amaan Ahmed",
  title: "AI Automation Engineer & Full Stack Developer",
  email: "amaanahmed.4104@gmail.com",
  headshot: "https://customer-assets.emergentagent.com/job_portfolio-amaan/artifacts/1ps0xf4o_Potrait.png",
  resume: "https://customer-assets.emergentagent.com/job_portfolio-amaan/artifacts/fvyoz37z_Amaan_Ahmed_resume%20%286%29.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/amaan-ahmed-578560293/",
    github: "https://github.com/Amaan41",
    leetcode: "https://leetcode.com/u/Amaan41/"
  },
  instagram: {
    cskstory: "https://www.instagram.com/thecskstory/",
    testcricket: "https://www.instagram.com/testcricketsaga/"
  }
};

export const about = {
  bio: "Passionate AI Automation Engineer and Full Stack Developer with expertise in building intelligent workflows and scalable web applications. I specialize in creating seamless automation solutions using cutting-edge technologies like n8n, while also developing robust full-stack applications. My experience spans from blockchain development during my Hyperledger internship to managing successful social media content creation.",
  highlights: [
    { number: "6+", label: "Full Stack Projects" },
    { number: "100K+", label: "Social Media Reach" },
    { number: "2+", label: "Years Content Creation" }
  ]
};

export const workExperience = [
  {
    id: 1,
    title: "Freelance AI Automation Engineer",
    company: "Self-Employed",
    period: "July 2025 - Present",
    description: "Specializing in creating intelligent automation workflows using n8n, API integrations, and custom solutions for clients across various industries.",
    achievements: [
      "Currently developing automation workflows for improved business efficiency",
      "Working on complex API integrations for seamless data flow",
      "Focusing on custom automation solutions with high reliability"
    ]
  },
  {
    id: 2,
    title: "Hyperledger Intern",
    company: "Hyperledger Foundation",
    period: "June - July 2025",
    description: "Worked on a batch accelerator for Hyperledger Fabric, significantly reducing transaction latency by batch-endorsing transactions with identical chaincode.",
    achievements: [
      "Developed batch accelerator reducing transaction latency significantly",
      "Implemented batch-endorsing for transactions with identical chaincode",
      "Gained expertise in Hyperledger Fabric and blockchain optimization"
    ]
  },
  {
    id: 3,
    title: "Content Creator",
    company: "Social Media",
    period: "2020 - Present",
    description: "Managing and growing Instagram pages focused on cricket and career guidance, building engaged communities.",
    achievements: [
      "Grew Instagram pages to 100K+ combined followers",
      "Created engaging content with high engagement rates",
      "Developed social media strategies and content calendars"
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "n8n Workflow Automation Demo",
    description: "Advanced automation workflow demonstrating complex API integrations, data processing, and intelligent decision-making capabilities using n8n platform.",
    technologies: ["n8n", "API Integration", "Automation", "Webhooks"],
    videoUrl: "https://www.youtube.com/watch?v=_0xml9uUnpo",
    featured: true
  },
  {
    id: 2,
    title: "Social Media Insights",
    description: "A MySQL-based database project providing content creators with comprehensive audience insights and detailed follower demographics analysis.",
    technologies: ["MySQL", "Python", "Data Analysis", "Dashboard"],
    github: "https://github.com/AnkitArjunag/DBMS",
    featured: false
  },
  {
    id: 3,
    title: "Distributed Systems Cluster Simulator",
    description: "Flask-based cluster management system featuring heartbeat monitoring, intelligent pod scheduling, and real-time web interface for node management.",
    technologies: ["Flask", "Python", "Distributed Systems", "WebSockets"],
    github: "https://github.com/AnkitArjunag/Distributed-Cluster-System-Framework",
    featured: false
  },
  {
    id: 4,
    title: "Decentralized Real Estate",
    description: "Web 3.0 approach to property ownership management and fractional investment using blockchain technology and smart contracts.",
    technologies: ["Blockchain", "Smart Contracts", "Web3", "React"],
    github: "https://github.com/Amaan41/PropertyTokenization",
    featured: false
  },
  {
    id: 5,
    title: "Bug Management System",
    description: "Full-stack web application for reporting, assigning, and managing bugs with comprehensive workflow management built using Spring Boot.",
    technologies: ["Spring Boot", "Java", "MySQL", "React"],
    github: "https://github.com/Amaan41/BugTracker",
    featured: false
  },
  {
    id: 6,
    title: "Spotify Trends Analysis",
    description: "Real-time music trends analysis system using Kafka-Spark for live streaming and batch processing of user listening patterns.",
    technologies: ["Kafka", "Apache Spark", "Python", "Real-time Analytics"],
    github: "https://github.com/Amaan41/music_trends",
    featured: false
  }
];

export const skills = {
  programming: [
    { name: "Python", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Java", level: 80 },
    { name: "TypeScript", level: 75 },
    { name: "SQL", level: 85 }
  ],
  frameworks: [
    { name: "React", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "Spring Boot", level: 80 },
    { name: "Flask", level: 85 },
    { name: "Express.js", level: 75 }
  ],
  tools: [
    { name: "n8n", level: 95 },
    { name: "Docker", level: 80 },
    { name: "Git", level: 90 },
    { name: "Apache Kafka", level: 75 },
    { name: "Apache Spark", level: 70 }
  ],
  databases: [
    { name: "MySQL", level: 85 },
    { name: "MongoDB", level: 80 },
    { name: "PostgreSQL", level: 75 },
    { name: "Redis", level: 70 }
  ],
  cloud: [
    { name: "AWS", level: 75 },
    { name: "Google Cloud", level: 70 },
    { name: "Docker", level: 80 },
    { name: "Kubernetes", level: 65 }
  ]
};

export const languages = [
  { name: "English", level: "Native", flag: "🇺🇸" },
  { name: "Hindi", level: "Native", flag: "🇮🇳" },
  { name: "Urdu", level: "Fluent", flag: "🇵🇰" }
];