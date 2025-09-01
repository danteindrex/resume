export const personalData = {
  // Basic Information
  name: "Dan Trevor Matovu",
  title: "AI Developer",
  location: "Kiira, Kyaliwajjala, Eden Road, Kampala, Uganda",
  experience: "4+ Years",
  email: "dantetrevordrex@gmail.com",
  phone: "+256 745 315 809",
  
  // Professional Summary
  summary: "Innovative AI Developer specializing in intelligent automation, machine learning solutions, and AI-driven applications. Expert in Python, deep learning frameworks, and multi-agent systems. Passionate about creating AI solutions that solve real-world problems through automation, natural language processing, and computer vision.",
  
  // Skills categorized by expertise level
  skills: {
    ai: {
      title: "AI & Machine Learning",
      description: "Development of AI-based solutions with Deep learning and intelligent automation.",
      technologies: [
        { name: "PyTorch", level: "Expert", years: "2+" },
        { name: "TensorFlow", level: "Advanced", years: "2+" },
        { name: "LangChain", level: "Expert", years: "1+" },
        { name: "CrewAI", level: "Expert", years: "1+" },
        { name: "Agent Development Kit", level: "Expert", years: "1+" },
        { name: "Unsloth", level: "Advanced", years: "1+" },
        { name: "Transformers", level: "Advanced", years: "1+" },
        { name: "Deep Learning", level: "Expert", years: "2+" }
      ]
    },
    backend: {
      title: "Backend Development & APIs",
      description: "Building robust APIs, automation systems, and scalable backend solutions.",
      technologies: [
        { name: "Python", level: "Expert", years: "4+" },
        { name: "Django", level: "Expert", years: "3+" },
        { name: "FastAPI", level: "Expert", years: "2+" },
        { name: "Flask", level: "Advanced", years: "2+" },
        { name: "REST APIs", level: "Expert", years: "4+" },
        { name: "System Automation", level: "Expert", years: "3+" },
        { name: "Rust", level: "Intermediate", years: "1+" },
        { name: "COBOL", level: "Intermediate", years: "1+" }
      ]
    },
    frontend: {
      title: "Frontend Development",
      description: "Creating responsive AI-powered interfaces and mobile applications.",
      technologies: [
        { name: "JavaScript", level: "Advanced", years: "3+" },
        { name: "React", level: "Advanced", years: "2+" },
        { name: "Flutter", level: "Advanced", years: "2+" },
        { name: "HTML5 & CSS3", level: "Advanced", years: "4+" },
        { name: "Dart", level: "Advanced", years: "2+" },
        { name: "Responsive Design", level: "Advanced", years: "3+" }
      ]
    },
    database: {
      title: "Database & Storage",
      description: "Designing efficient database schemas and optimizing performance.",
      technologies: [
        { name: "PostgreSQL", level: "Expert", years: "3+" },
        { name: "MySQL", level: "Expert", years: "3+" },
        { name: "Firebase", level: "Advanced", years: "2+" },
        { name: "Supabase", level: "Advanced", years: "1+" },
        { name: "SQL", level: "Expert", years: "4+" }
      ]
    },
    cloud: {
      title: "Cloud & DevOps",
      description: "Deploying AI solutions and scaling applications in cloud environments.",
      technologies: [
        { name: "Google Cloud", level: "Advanced", years: "2+" },
        { name: "Firebase", level: "Advanced", years: "2+" },
        { name: "Docker", level: "Advanced", years: "2+" },
        { name: "CI/CD", level: "Advanced", years: "2+" },
        { name: "GitHub Actions", level: "Advanced", years: "2+" },
        { name: "API Integration", level: "Expert", years: "3+" },
        { name: "Cloud-based Automation", level: "Expert", years: "2+" }
      ]
    }
  },
  
  // Work Experience
  workExperience: [
    {
      title: "AI Projects | Hackathon Contributor",
      company: "Independent Contributor",
      location: "Remote",
      period: "2025 - Present",
      description: "Building cutting-edge AI solutions and participating in global hackathons to solve real-world problems.",
      achievements: [
        "Built Deep_Jobs, an AI-powered job search tool that analyzes developer portfolios (GitHub, resumes) to match with job openings using CrewAI and Perplexity API",
        "Created E‑Govt WhatsApp Helpdesk, a multi-agent virtual assistant deployed on WhatsApp that guides citizens through accessing government services using ADK and LLMs",
        "Led development of AI-driven job recommendation engine that analyzes GitHub projects and resumes to match candidates with relevant opportunities",
        "Integrated CrewAI, Perplexity's deep research API, and Gemini Vision API to power multi-agent job search and application automation"
      ],
      technologies: ["CrewAI", "Perplexity API", "ADK", "LLMs", "FastAPI", "Gemini Vision API"]
    },
    {
      title: "Software Developer",
      company: "Taste and Tasty Restaurant",
      location: "Kampala, Uganda",
      period: "March 2023 - Present",
      description: "Developed and deployed an AI-powered restaurant ordering system using Flutter and Firebase.",
      achievements: [
        "Reduced manual processing time by 50% through AI-powered automation",
        "Designed automated order tracking workflows, ensuring real-time data synchronization between customers and kitchen staff",
        "Integrated secure API connections to streamline payment processing and customer management",
        "Collaborated with designers and stakeholders to optimize user experience and system efficiency"
      ],
      technologies: ["Flutter", "Firebase", "AI Integration", "Real-time Data", "Payment APIs"]
    },
    {
      title: "NASA Space Apps Challenge Participant",
      company: "NASA Space Apps Challenge",
      location: "Remote",
      period: "2024",
      description: "Led a team in developing a real-time crop monitoring app using NASA satellite imagery to assist farmers with AI-driven insights.",
      achievements: [
        "Trained a Convolutional Neural network for satellite imagery detection",
        "Designed an automated data pipeline for satellite image processing, improving accuracy in agricultural predictions",
        "Implemented backend services in Python (Django) to handle data ingestion and analysis",
        "Led team development of real-time crop monitoring application"
      ],
      technologies: ["Python", "Django", "CNN", "NASA APIs", "Satellite Imagery", "AI/ML"]
    },
    {
      title: "Assistant Consultant Intern",
      company: "Hak Computers",
      location: "Kampala, Uganda",
      period: "June 2020 - July 2021",
      description: "Provided IT support and troubleshooting for system networks, improving operational efficiency.",
      achievements: [
        "Improved operational efficiency through comprehensive IT support and troubleshooting",
        "Assisted in automation of system maintenance tasks, reducing downtime by 20%",
        "Managed system integrations for print jobs and networked devices, optimizing resource utilization",
        "Gained hands-on experience in system administration and network management"
      ],
      technologies: ["System Administration", "Network Management", "IT Support", "Automation"]
    }
  ],
  
  // Notable Projects
  projects: [
    {
      name: "Deep_Jobs",
      description: "AI-powered job search tool that analyzes developer portfolios (GitHub, resumes) to match with job openings using CrewAI and Perplexity API.",
      technologies: ["CrewAI", "Perplexity API", "FastAPI", "Gemini Vision API", "Python"],
      features: [
        "AI-driven job recommendation engine",
        "GitHub project analysis",
        "Resume parsing and matching",
        "Multi-agent job search automation",
        "Beta auto-application functionality"
      ],
      metrics: {
        accuracy: "90%+",
        processing: "< 5s",
        integrations: "10+ APIs"
      }
    },
    {
      name: "E‑Govt WhatsApp Helpdesk",
      description: "Multi-agent conversational chatbot on WhatsApp to answer government service questions using Google's ADK and WhatsApp Cloud API.",
      technologies: ["Google ADK", "WhatsApp Cloud API", "Vertex AI", "Perplexity LLMs", "Google Cloud Run"],
      features: [
        "Multi-agent conversation system",
        "Real-time Q&A and document lookup",
        "Intent recognition and routing",
        "Government service guidance",
        "Cloud-based deployment"
      ],
      metrics: {
        responseTime: "< 3s",
        accuracy: "95%+",
        deployment: "Cloud Run"
      }
    },
    {
      name: "System GPT",
      description: "AI-powered business management system that automates workflows, customer interactions, and business intelligence tasks.",
      technologies: ["Python", "Django", "AI/ML", "REST APIs", "Cloud Services"],
      features: [
        "AI-driven workflow automation",
        "System monitoring optimization",
        "Business intelligence dashboards",
        "Real-time data processing",
        "Customer interaction automation"
      ],
      metrics: {
        efficiency: "60%+ improvement",
        automation: "80% workflows",
        uptime: "99.5%"
      }
    },
    {
      name: "NASA Crop Monitoring App",
      description: "Real-time crop monitoring application using NASA satellite imagery to assist farmers with AI-driven insights.",
      technologies: ["Python", "Django", "CNN", "NASA APIs", "Satellite Imagery Processing"],
      features: [
        "Convolutional Neural Network for imagery detection",
        "Automated satellite image processing pipeline",
        "Agricultural prediction algorithms",
        "Real-time crop monitoring",
        "Farmer assistance dashboard"
      ],
      metrics: {
        accuracy: "85%+ predictions",
        processing: "Real-time",
        coverage: "Global satellite data"
      }
    }
  ],
  
  // Education & Certifications
  education: [
    {
      degree: "Diploma in Computer Science",
      institution: "Uganda Institute of Information and Communication Technology (UICT)",
      location: "Kampala, Uganda",
      year: "2023",
      achievements: ["Specialized in Software Development", "Focus on AI and Backend Systems"]
    }
  ],
  
  certifications: [
    {
      name: "CS50 Python Certificate",
      issuer: "Harvard University",
      year: "2023",
      credentialId: "CS50-Python-2023"
    },
    {
      name: "Certificate in Business Communication",
      issuer: "HP Life",
      year: "2022",
      credentialId: "HPLife-BC-2022"
    },
    {
      name: "Certificate in Video Editing with After Effects",
      issuer: "LinkedIn Learning",
      year: "2022",
      credentialId: "LinkedIn-AE-2022"
    }
  ],
  
  // Achievements & Stats
  achievements: {
    projectsCompleted: "15+",
    yearsExperience: "4+",
    clientSatisfaction: "95%",
    hackathons: "5+",
    aiProjects: "10+",
    technologiesMastered: "20+"
  },
  
  // Languages
  languages: [
    { name: "English", level: "Native" },
    { name: "Luganda", level: "Native" },
    { name: "Swahili", level: "Conversational" }
  ],
  
  // Social Links
  social: {
    github: "https://github.com/danteindrex",
    linkedin: "https://www.linkedin.com/in/dantetrevordrex",
    twitter: "https://twitter.com/dantetrevordrex",
    email: "mailto:dantetrevordrex@gmail.com",
    phone: "tel:+256745315809"
  },
  
  // Availability
  availability: {
    status: "Available for hire",
    workType: ["Remote", "Hybrid", "Contract", "Full-time"],
    timeZone: "EAT (UTC+3)",
    preferredProjects: ["AI Development", "Machine Learning Solutions", "Intelligent Automation", "Multi-Agent Systems", "AI-Powered Applications"]
  }
};

export type PersonalData = typeof personalData;