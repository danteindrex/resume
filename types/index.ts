// Personal Information Types
export interface PersonalInfo {
  name: string
  title: string
  location: {
    address: string
    city: string
    country: string
  }
  experience: string
  contact: {
    github: string
    email: string
    phone: string
  }
  summary: string
  stats: {
    projectsCompleted: number
    clientSatisfaction: number
    hackathons: number
    aiProjects: number
    technologiesMastered: number
  }
}

// GitHub Integration Types
export interface Repository {
  id: number
  name: string
  description: string
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string
  topics: string[]
  updated_at: string
}

export interface GitHubStats {
  public_repos: number
  followers: number
  following: number
  total_stars: number
  total_forks: number
  languages: Record<string, number>
}

export interface GitHubUser {
  login: string
  name: string
  bio: string
  location: string
  public_repos: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}

// 3D Scene Types
export interface Scene3DProps {
  isMobile: boolean
  repositories: Repository[]
  userStats: GitHubStats
}

export interface FloatingCardProps {
  repository: Repository
  position: [number, number, number]
  rotation: [number, number, number]
}

// Robot Model Types
export interface RobotModel {
  modelPath: string
  textures: {
    ao: string
    emission: string
    metallic: string
    normal: string
    roughness: string
    albedo: string
  }
  cursorInteraction: {
    followCursor: boolean
    lookAtCursor: boolean
    headTracking: boolean
    eyeTracking: boolean
    smoothing: number
  }
  animations: {
    idle: string
    wave: string
    point: string
    nod: string
    typing: string
  }
  position: [number, number, number]
  scale: [number, number, number]
  rotation: [number, number, number]
}

// Cursor Interaction Types
export interface RobotCursorSystem {
  mousePosition: { x: number; y: number }
  normalizedMouse: { x: number; y: number }
  headRotation: { x: number; y: number; z: number }
  eyeRotation: { x: number; y: number }
  interactionZones: {
    hover: boolean
    click: boolean
    scroll: boolean
  }
  triggerAnimation: (animationName: string) => void
  lerp: (start: number, end: number, factor: number) => number
}

// Project Types
export interface Project {
  id: string
  name: string
  description: string
  longDescription: string
  technologies: string[]
  features: string[]
  githubUrl?: string
  liveUrl?: string
  images: string[]
  category: 'AI' | 'Web' | 'Mobile' | 'System'
  status: 'Completed' | 'In Progress' | 'Planned'
  year: number
}

// Skills Types
export interface Skill {
  name: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  yearsOfExperience: number
  projects: string[]
}

export interface SkillCategory {
  category: string
  skills: Skill[]
}

// PDF Generation Types
export interface ResumeData {
  personalInfo: PersonalInfo
  experience: Experience[]
  projects: Project[]
  skills: Skill[]
  education: Education[]
  certifications: Certification[]
}

export interface Experience {
  id: string
  title: string
  company: string
  location: string
  startDate: string
  endDate: string
  description: string[]
  technologies: string[]
}

export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  year: string
  description?: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  year: string
  url?: string
}