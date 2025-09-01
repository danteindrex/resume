import { PersonalInfo, Project, SkillCategory } from '@/types'

// Personal Information
export const PERSONAL_INFO: PersonalInfo = {
  name: "Dan Trevor Matovu",
  title: "AI Developer",
  location: {
    address: "Kiira, Kyaliwajjala, Eden Road",
    city: "Kampala",
    country: "Uganda"
  },
  experience: "4+ Years",
  contact: {
    github: "danteindrex",
    email: "dantetrevordrex@gmail.com",
    phone: "+256 745 315 809"
  },
  summary: "Passionate AI Developer specializing in machine learning, intelligent automation, and multi-agent systems. With 4+ years of experience building innovative AI solutions, I focus on creating intelligent systems that solve real-world problems. Based in Kampala, Uganda, I work with cutting-edge technologies like PyTorch, TensorFlow, LangChain, and CrewAI to develop sophisticated AI applications.",
  stats: {
    projectsCompleted: 15,
    clientSatisfaction: 95,
    hackathons: 5,
    aiProjects: 10,
    technologiesMastered: 20
  }
}

// Featured Projects
export const FEATURED_PROJECTS: Project[] = [
  {
    id: "deep-jobs",
    name: "Deep_Jobs",
    description: "AI-powered job search tool using CrewAI and Perplexity API",
    longDescription: "Advanced job matching system that analyzes portfolios and matches candidates with relevant opportunities using multi-agent AI systems. Features intelligent portfolio analysis, automated job recommendations, and real-time market insights.",
    technologies: ["Python", "CrewAI", "Perplexity API", "FastAPI", "React", "PostgreSQL"],
    features: ["Portfolio Analysis", "Job Matching", "AI Recommendations", "Real-time Updates", "Multi-agent System"],
    githubUrl: "https://github.com/danteindrex/deep-jobs",
    category: "AI",
    status: "Completed",
    year: 2024,
    images: []
  },
  {
    id: "egovt-whatsapp",
    name: "E‑Govt WhatsApp Helpdesk",
    description: "Multi-agent chatbot for government services using LangChain",
    longDescription: "Intelligent government service chatbot that provides citizens with instant access to government information and services through WhatsApp. Built with multi-agent architecture for handling complex queries and routing.",
    technologies: ["Python", "LangChain", "WhatsApp API", "FastAPI", "MongoDB", "Docker"],
    features: ["Multi-agent Architecture", "Natural Language Processing", "Service Integration", "24/7 Availability"],
    category: "AI",
    status: "Completed",
    year: 2024,
    images: []
  },
  {
    id: "system-gpt",
    name: "System GPT",
    description: "Business automation platform with AI-powered workflows",
    longDescription: "Comprehensive business automation platform that uses GPT models to create intelligent workflows, automate repetitive tasks, and provide AI-powered insights for business operations.",
    technologies: ["Python", "OpenAI GPT", "Django", "Celery", "Redis", "React", "TypeScript"],
    features: ["Workflow Automation", "AI Integration", "Business Intelligence", "Custom Integrations"],
    category: "AI",
    status: "Completed",
    year: 2023,
    images: []
  },
  {
    id: "nasa-crop-monitoring",
    name: "NASA Crop Monitoring App",
    description: "Satellite-based crop monitoring using machine learning",
    longDescription: "Advanced crop monitoring application that uses NASA satellite data and machine learning algorithms to provide farmers with real-time insights about crop health, weather patterns, and yield predictions.",
    technologies: ["Python", "TensorFlow", "NASA APIs", "Satellite Imagery", "React Native", "AWS"],
    features: ["Satellite Data Analysis", "Crop Health Monitoring", "Weather Integration", "Yield Prediction"],
    category: "AI",
    status: "Completed",
    year: 2023,
    images: []
  }
]

// Skills Categories
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: [
      { name: "PyTorch", level: "Expert", yearsOfExperience: 3, projects: ["Deep_Jobs", "NASA App"] },
      { name: "TensorFlow", level: "Advanced", yearsOfExperience: 2, projects: ["System GPT", "NASA App"] },
      { name: "LangChain", level: "Expert", yearsOfExperience: 2, projects: ["E-Govt WhatsApp", "System GPT"] },
      { name: "CrewAI", level: "Expert", yearsOfExperience: 1, projects: ["Deep_Jobs"] },
      { name: "OpenAI GPT", level: "Advanced", yearsOfExperience: 2, projects: ["System GPT", "E-Govt WhatsApp"] },
      { name: "Scikit-learn", level: "Advanced", yearsOfExperience: 3, projects: ["NASA App", "Deep_Jobs"] },
      { name: "Pandas", level: "Expert", yearsOfExperience: 4, projects: ["All Projects"] },
      { name: "NumPy", level: "Expert", yearsOfExperience: 4, projects: ["All Projects"] }
    ]
  },
  {
    category: "Backend Development",
    skills: [
      { name: "Python", level: "Expert", yearsOfExperience: 4, projects: ["All Projects"] },
      { name: "FastAPI", level: "Advanced", yearsOfExperience: 2, projects: ["Deep_Jobs", "E-Govt WhatsApp"] },
      { name: "Django", level: "Advanced", yearsOfExperience: 3, projects: ["System GPT"] },
      { name: "PostgreSQL", level: "Advanced", yearsOfExperience: 3, projects: ["Deep_Jobs", "System GPT"] },
      { name: "MongoDB", level: "Intermediate", yearsOfExperience: 2, projects: ["E-Govt WhatsApp"] },
      { name: "Redis", level: "Intermediate", yearsOfExperience: 2, projects: ["System GPT"] },
      { name: "Celery", level: "Intermediate", yearsOfExperience: 2, projects: ["System GPT"] }
    ]
  },
  {
    category: "Frontend Development",
    skills: [
      { name: "React", level: "Advanced", yearsOfExperience: 3, projects: ["Deep_Jobs", "System GPT"] },
      { name: "TypeScript", level: "Advanced", yearsOfExperience: 2, projects: ["System GPT"] },
      { name: "Next.js", level: "Intermediate", yearsOfExperience: 1, projects: ["Portfolio"] },
      { name: "React Native", level: "Intermediate", yearsOfExperience: 1, projects: ["NASA App"] },
      { name: "Tailwind CSS", level: "Advanced", yearsOfExperience: 2, projects: ["Portfolio", "Deep_Jobs"] }
    ]
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS", level: "Intermediate", yearsOfExperience: 2, projects: ["NASA App", "System GPT"] },
      { name: "Docker", level: "Intermediate", yearsOfExperience: 2, projects: ["E-Govt WhatsApp", "System GPT"] },
      { name: "Git", level: "Advanced", yearsOfExperience: 4, projects: ["All Projects"] },
      { name: "Linux", level: "Advanced", yearsOfExperience: 4, projects: ["All Projects"] }
    ]
  }
]

// Availability Information
export const AVAILABILITY = {
  status: "Available for hire",
  workTypes: ["Remote", "Hybrid", "Contract", "Full-time"],
  timezone: "EAT (UTC+3)",
  preferredProjects: [
    "AI Development",
    "Machine Learning Solutions", 
    "Intelligent Automation",
    "Multi-Agent Systems"
  ]
}

// Education & Certifications
export const EDUCATION = [
  {
    id: "uict-diploma",
    degree: "Diploma in Computer Science",
    institution: "UICT (Uganda Institute of Information and Communications Technology)",
    location: "Kampala, Uganda",
    year: "2023",
    description: "Specialized in software development, algorithms, and computer systems"
  }
]

export const CERTIFICATIONS = [
  {
    id: "cs50-python",
    name: "CS50 Python Certificate",
    issuer: "Harvard University",
    year: "2023",
    url: "https://certificates.cs50.io/"
  },
  {
    id: "hp-life-business",
    name: "HP Life Business Communication",
    issuer: "HP Life",
    year: "2023"
  },
  {
    id: "linkedin-learning",
    name: "Various LinkedIn Learning Certificates",
    issuer: "LinkedIn Learning",
    year: "2022-2023"
  }
]

// Languages
export const LANGUAGES = [
  { name: "English", level: "Native" },
  { name: "Luganda", level: "Native" },
  { name: "Swahili", level: "Conversational" }
]