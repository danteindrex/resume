# Design Document

## Overview

This design document outlines the architecture and implementation approach for Dan Trevor Matovu's modern 3D portfolio website. The application will be built using Next.js 15 with React 19, featuring an immersive 3D experience powered by Three.js and React Three Fiber, with automatic GitHub integration and responsive design optimized for both desktop and mobile devices.

The website will showcase Dan's expertise as an AI Developer through interactive 3D visualizations, real-time GitHub data integration, and a cohesive green-themed design that reflects his professional brand and Uganda-based location.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    A[Next.js 15 App Router] --> B[React 19 Components]
    B --> C[3D Scene Manager]
    B --> D[GitHub API Service]
    B --> E[PDF Generator Service]
    
    C --> F[Three.js/React Three Fiber]
    F --> G[3D Models & Animations]
    F --> H[Particle Systems]
    F --> I[Interactive Elements]
    
    D --> J[GitHub REST API]
    J --> K[Repository Data]
    J --> L[User Statistics]
    
    E --> M[jsPDF + html2canvas]
    M --> N[Resume PDF Output]
    
    B --> O[Responsive Layout System]
    O --> P[Desktop 3D View]
    O --> Q[Mobile 2D View]
    
    R[Tailwind CSS] --> B
    S[Framer Motion] --> B
    T[Environment Variables] --> D
```

### Technology Stack

- **Frontend Framework**: Next.js 15 with App Router
- **React Version**: React 19 with TypeScript
- **3D Graphics**: Three.js ecosystem (React Three Fiber, Drei, PostProcessing)
- **Styling**: Tailwind CSS with custom green theme and modern typography
- **Typography**: Inter font family with custom font weights and modern styling
- **Animations**: Framer Motion for UI animations
- **PDF Generation**: jsPDF + html2canvas
- **API Integration**: GitHub REST API
- **State Management**: React hooks and context
- **Performance**: Next.js built-in optimizations, lazy loading

### Deployment Architecture

- **Hosting**: Vercel (optimized for Next.js)
- **Environment**: Production, staging, and development environments
- **CDN**: Automatic asset optimization and global distribution
- **Performance Monitoring**: Web Vitals tracking

## Components and Interfaces

### Core Component Structure

```typescript
// Main layout components
interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

// 3D Scene components
interface Scene3DProps {
  isMobile: boolean;
  repositories: Repository[];
  userStats: GitHubStats;
}

interface FloatingCardProps {
  repository: Repository;
  position: [number, number, number];
  rotation: [number, number, number];
}

// GitHub integration
interface Repository {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
  updated_at: string;
}

interface GitHubStats {
  public_repos: number;
  followers: number;
  following: number;
  total_stars: number;
  total_forks: number;
  languages: Record<string, number>;
}

// PDF generation
interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  education: Education[];
  certifications: Certification[];
}
```

### Component Hierarchy

```
App (layout.tsx)
├── Header
│   ├── Navigation
│   └── ThemeToggle
├── Main Content
│   ├── HeroSection
│   │   ├── PersonalInfo
│   │   ├── 3DScene (desktop)
│   │   └── AnimatedBackground (mobile)
│   ├── ProjectsSection
│   │   ├── ProjectCard (Deep_Jobs)
│   │   ├── ProjectCard (E-Govt WhatsApp)
│   │   ├── ProjectCard (System GPT)
│   │   └── ProjectCard (NASA App)
│   ├── SkillsSection
│   │   ├── SkillCategory (AI/ML)
│   │   ├── SkillCategory (Backend)
│   │   ├── SkillCategory (Frontend)
│   │   └── SkillCategory (Cloud/DevOps)
│   ├── ExperienceSection
│   │   └── ExperienceTimeline
│   ├── GitHubSection
│   │   ├── GitHubStats
│   │   └── RepositoryGrid
│   └── ContactSection
│       ├── ContactInfo
│       ├── AvailabilityStatus
│       └── PDFDownload
└── Footer
```

### 3D Scene Architecture

```typescript
// 3D Scene Manager
interface Scene3DManager {
  camera: PerspectiveCamera;
  scene: Scene;
  renderer: WebGLRenderer;
  controls: OrbitControls;
  
  // Core 3D elements
  backgroundParticles: ParticleSystem;
  floatingCards: FloatingCard[];
  interactiveModel: InteractiveModel;
  ambientLighting: AmbientLight[];
  
  // Animation systems
  mouseTracker: MouseTracker;
  scrollAnimator: ScrollAnimator;
  particleAnimator: ParticleAnimator;
}

// Responsive 3D system
interface ResponsiveScene {
  desktop: Scene3DConfig;
  tablet: Scene3DConfig;
  mobile: Scene2DConfig;
}
```

## Design System

### Sougen.co Typography System (Exact Implementation)

The website will use the exact typography system from Sougen.co, featuring Akrobat as the primary display font with Rubik and Open Sans as fallbacks, matching their precise specifications.

```typescript
interface SougenTypographySystem {
  fontFamily: {
    primary: 'Akrobat, Rubik, Open Sans, Helvetica, Arial, sans-serif';
    display: 'Rubik, Open Sans, Helvetica, Arial, sans-serif';
    body: 'Open Sans, Noto Sans, Noto Sans JP, Helvetica, Arial, sans-serif';
  };
  
  // Exact Sougen.co font specifications
  typography: {
    h1: {
      fontSize: '50px';
      lineHeight: '52px';
      letterSpacing: '0.205em';
      fontWeight: 400;
      fontFamily: 'Rubik, Open Sans, Helvetica, Arial, sans-serif';
    };
    h2: {
      fontSize: '50px';
      lineHeight: '52px';
      letterSpacing: '0.205em';
      fontWeight: 400;
      fontFamily: 'Rubik, Open Sans, Helvetica, Arial, sans-serif';
    };
    h3: {
      fontSize: '23px';
      lineHeight: '125%';
      letterSpacing: '0.16em';
      fontWeight: 400;
      fontFamily: 'Rubik, Open Sans, Helvetica, Arial, sans-serif';
    };
    h4: {
      fontSize: '16px';
      lineHeight: '20px';
      letterSpacing: '0.16em';
      fontWeight: 600;
      fontFamily: 'Rubik, Open Sans, Helvetica, Arial, sans-serif';
    };
    h5: {
      fontSize: '12px';
      lineHeight: '15px';
      letterSpacing: '0.07em';
      fontWeight: 700;
    };
    h6: {
      fontSize: '12px';
      lineHeight: '16px';
    };
    p: {
      fontSize: '15px';
      lineHeight: '160%';
      letterSpacing: '0.07em';
      fontWeight: 400;
      userSelect: 'text';
    };
    'p.sml': {
      fontSize: '12px';
      lineHeight: '19px';
      letterSpacing: '0.07em';
      color: '#000';
    };
    'p.subtitle': {
      fontSize: '12px';
      lineHeight: '19px';
      letterSpacing: '0.07em';
      fontWeight: 700;
    };
    'p.xs': {
      fontSize: '9px';
      lineHeight: '14px';
      letterSpacing: '0.03em';
      fontWeight: 600;
      color: '#242424';
    };
  };
}
```

### Sougen.co Color System (Exact Implementation)

```typescript
interface SougenColorSystem {
  // Primary colors from Sougen.co
  primary: {
    text: '#242424';           // Main text color
    background: '#ffffff';     // Background color
    selection: '#16ebeb';      // Text selection color
    selectionText: '#000000';  // Text color on selection
  };
  
  // Green theme adaptation for Dan's portfolio
  green: {
    primary: '#10b981';        // Emerald 500
    secondary: '#34d399';      // Emerald 400
    accent: '#6ee7b7';         // Emerald 300
    dark: '#059669';           // Emerald 600
    light: '#a7f3d0';         // Emerald 200
  };
}
```

### Sougen.co Base Styles (Exact Implementation)

```css
/* Exact Sougen.co base styles */
body {
  color: #242424;
  background-color: #ffffff;
  -webkit-overflow-scrolling: touch;
  font-family: 'Open Sans', 'Noto Sans', 'Noto Sans JP', 'Helvetica', 'Arial', sans-serif;
  text-rendering: optimizeLegibility;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}

/* Sougen.co selection styles */
::-moz-selection {
  color: #000000;
  background: #16ebeb;
}

::selection {
  color: #000000;
  background: #16ebeb;
}

/* Sougen.co typography classes */
h1, h2 {
  font-size: 50px;
  line-height: 52px;
  letter-spacing: 0.205em;
  font-weight: 400;
}

h3 {
  font-size: 23px;
  line-height: 125%;
  letter-spacing: 0.16em;
  font-weight: 400;
}

h4 {
  font-size: 16px;
  line-height: 20px;
  letter-spacing: 0.16em;
  font-weight: 600;
}

h5 {
  font-size: 12px;
  line-height: 15px;
  letter-spacing: 0.07em;
  font-weight: 700;
}

h6 {
  font-size: 12px;
  line-height: 16px;
}

p {
  font-weight: 400;
  font-size: 15px;
  line-height: 160%;
  letter-spacing: 0.07em;
  -webkit-user-select: text;
  -moz-user-select: text;
  user-select: text;
}

p.sml {
  color: #000000;
  font-size: 12px;
  line-height: 19px;
  letter-spacing: 0.07em;
}

p.subtitle {
  font-size: 12px;
  line-height: 19px;
  letter-spacing: 0.07em;
  font-weight: 700;
}

p.xs {
  font-weight: 600;
  font-size: 9px;
  line-height: 14px;
  letter-spacing: 0.03em;
  color: #242424;
}

/* Font family classes */
.rubik {
  font-family: 'Rubik', 'Open Sans', 'Helvetica', 'Arial', sans-serif;
}

.akrobat {
  font-family: 'Akrobat', 'Rubik', 'Open Sans', 'Helvetica', 'Arial', sans-serif;
}

/* Heading font families */
h1, h2, h3, h4 {
  font-family: 'Rubik', 'Open Sans', 'Helvetica', 'Arial', sans-serif;
  -webkit-user-select: text;
  -moz-user-select: text;
  user-select: text;
}

h5, h6 {
  -webkit-user-select: text;
  -moz-user-select: text;
  user-select: text;
}
```

### Sougen.co Loading System (Exact Implementation)

Based on the actual Sougen.co HTML structure, here's their exact loading implementation:

```typescript
interface SougenLoadingSystem {
  // Exact Sougen.co loading structure
  loadingContainer: {
    className: 'sc-df9972ce-0 ethdOb';
    style: { opacity: 0 }; // Initially hidden
  };
  
  logoContainer: {
    className: 'sc-df9972ce-1 bWZVvJ';
    logoSvg: {
      className: 'sc-ad78894e-0 lmmNtS';
      width: 220;
      height: 45;
      viewBox: '0 0 780 159';
    };
  };
  
  progressBar: {
    container: {
      className: 'sc-df9972ce-2 csldHG loadProgBar';
      style: { opacity: 0 };
    };
    bar: {
      className: 'sc-df9972ce-3 eccpQd';
      style: { transform: 'scaleX(0) translateZ(0)' };
    };
  };
}
```

```css
/* Exact Sougen.co Loading Classes (from their CSS) */
.sc-df9972ce-0.ethdOb {
  /* Loading container styles */
  opacity: 0;
}

.sc-df9972ce-1.bWZVvJ {
  /* Logo container styles */
}

.sc-ad78894e-0.lmmNtS {
  /* Logo SVG styles */
}

.sc-df9972ce-2.csldHG.loadProgBar {
  /* Progress bar container */
  opacity: 0;
}

.sc-df9972ce-3.eccpQd {
  /* Progress bar */
  transform: scaleX(0) translateZ(0);
}

/* Sougen.co Logo SVG (exact path data) */
.sougen-logo-svg {
  width: 220px;
  height: 45px;
}

/* Adapted for Dan's portfolio with green theme */
.loading-progress-bar {
  background: linear-gradient(90deg, #10b981, #34d399);
  transform-origin: left;
  transition: transform 2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Robot 3D Model Integration (Bot.fbx)

```typescript
interface RobotModel {
  // Model configuration
  modelPath: '/robot/source/Bot.fbx';
  textures: {
    ao: '/robot/textures/AO.png';        // Ambient Occlusion
    emission: '/robot/textures/Ee.png';   // Emission/Glow
    metallic: '/robot/textures/M.png';    // Metallic
    normal: '/robot/textures/N.png';      // Normal Map
    roughness: '/robot/textures/R.png';   // Roughness
    albedo: '/robot/textures/T2.png';     // Base Color/Albedo
  };
  
  // Robot interactions (Sougen.co style)
  cursorInteraction: {
    followCursor: boolean;
    lookAtCursor: boolean;
    headTracking: boolean;
    eyeTracking: boolean;
    smoothing: number; // 0.1 for smooth following
  };
  
  // Robot animations
  animations: {
    idle: string;
    wave: string;
    point: string;
    nod: string;
    typing: string;
  };
  
  // Robot positioning
  position: [number, number, number];
  scale: [number, number, number];
  rotation: [number, number, number];
}
```

```typescript
// Robot Cursor Interaction System (Sougen.co inspired)
interface RobotCursorSystem {
  // Mouse tracking
  mousePosition: { x: number; y: number };
  normalizedMouse: { x: number; y: number }; // -1 to 1
  
  // Robot head/eye tracking
  headRotation: { x: number; y: number; z: number };
  eyeRotation: { x: number; y: number };
  
  // Interaction zones
  interactionZones: {
    hover: boolean;
    click: boolean;
    scroll: boolean;
  };
  
  // Animation triggers
  triggerAnimation: (animationName: string) => void;
  
  // Smooth interpolation
  lerp: (start: number, end: number, factor: number) => number;
}
```

### Image Cuts and Shape Cuts (Sougen.co Style)

```css
/* Geometric Shape Cuts - Sougen.co Inspired */
.shape-cut-diagonal {
  clip-path: polygon(0 0, 100% 0, 85% 100%, 0% 100%);
}

.shape-cut-hexagon {
  clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
}

.shape-cut-arrow {
  clip-path: polygon(0% 20%, 60% 20%, 60% 0%, 100% 50%, 60% 100%, 60% 80%, 0% 80%);
}

.shape-cut-notch {
  clip-path: polygon(0% 0%, 100% 0%, 100% 75%, 75% 100%, 0% 100%);
}

/* Image Masking Effects */
.image-mask-organic {
  mask: radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 70%);
  -webkit-mask: radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 70%);
}

.image-mask-geometric {
  mask: polygon(0% 0%, 100% 0%, 100% 75%, 75% 100%, 0% 100%);
  -webkit-mask: polygon(0% 0%, 100% 0%, 100% 75%, 75% 100%, 0% 100%);
}

/* Project Card Shape Cuts */
.project-card {
  position: relative;
  overflow: hidden;
  border-radius: 0;
}

.project-card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-left: 30px solid transparent;
  border-top: 30px solid #10b981;
  z-index: 2;
}

.project-card-image {
  clip-path: polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%);
  transition: clip-path 0.3s ease;
}

.project-card:hover .project-card-image {
  clip-path: polygon(0 0, 100% 0, 100% 0, 100% 100%, 0 100%);
}

/* Skill Category Shape Cuts */
.skill-category {
  clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(52, 211, 153, 0.05));
  border: 1px solid rgba(16, 185, 129, 0.2);
}
```

### Green Color Palette

```typescript
interface ColorPalette {
  green: {
    50: '#f0fdf4';   // Very light green
    100: '#dcfce7';  // Light green
    200: '#bbf7d0';  // Lighter green
    300: '#86efac';  // Light emerald
    400: '#4ade80';  // Medium green
    500: '#22c55e';  // Standard green
    600: '#16a34a';  // Darker green
    700: '#15803d';  // Dark green
    800: '#166534';  // Very dark green
    900: '#14532d';  // Darkest green
  };
  
  emerald: {
    400: '#34d399';  // Light emerald
    500: '#10b981';  // Standard emerald
    600: '#059669';  // Dark emerald
  };
  
  lime: {
    400: '#a3e635';  // Light lime
    500: '#84cc16';  // Standard lime
  };
  
  forest: {
    600: '#16a34a';  // Forest green
    700: '#15803d';  // Dark forest
    800: '#166534';  // Darker forest
  };
}
```

### Glass-morphism Design Elements

```css
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: 16px;
  box-shadow: 
    0 8px 32px rgba(34, 197, 94, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.glass-button {
  background: linear-gradient(135deg, 
    rgba(34, 197, 94, 0.2), 
    rgba(16, 185, 129, 0.3)
  );
  backdrop-filter: blur(8px);
  border: 1px solid rgba(34, 197, 94, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.glass-button:hover {
  background: linear-gradient(135deg, 
    rgba(34, 197, 94, 0.3), 
    rgba(16, 185, 129, 0.4)
  );
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(34, 197, 94, 0.2);
}
```

## Data Models

### Personal Information Model

```typescript
interface PersonalInfo {
  name: string; // "Dan Trevor Matovu"
  title: string; // "AI Developer"
  location: {
    address: string; // "Kiira, Kyaliwajjala, Eden Road"
    city: string; // "Kampala"
    country: string; // "Uganda"
  };
  experience: string; // "4+ Years"
  contact: {
    github: string; // "danteindrex"
    email: string; // "dantetrevordrex@gmail.com"
    phone: string; // "+256 745 315 809"
  };
  summary: string;
  stats: {
    projectsCompleted: number; // 15+
    clientSatisfaction: number; // 95%
    hackathons: number; // 5+
    aiProjects: number; // 10+
    technologiesMastered: number; // 20+
  };
}
```

### Skills and Technologies Model

```typescript
interface SkillCategory {
  category: string;
  skills: Skill[];
}

interface Skill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  yearsOfExperience: number;
  projects: string[];
}

const skillCategories: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: [
      { name: "PyTorch", level: "Expert", yearsOfExperience: 3, projects: ["Deep_Jobs", "NASA App"] },
      { name: "TensorFlow", level: "Advanced", yearsOfExperience: 2, projects: ["System GPT"] },
      { name: "LangChain", level: "Expert", yearsOfExperience: 2, projects: ["E-Govt WhatsApp"] },
      // ... more skills
    ]
  },
  // ... more categories
];
```

### Project Model

```typescript
interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  images: string[];
  category: 'AI' | 'Web' | 'Mobile' | 'System';
  status: 'Completed' | 'In Progress' | 'Planned';
  year: number;
}

const featuredProjects: Project[] = [
  {
    id: "deep-jobs",
    name: "Deep_Jobs",
    description: "AI-powered job search tool using CrewAI and Perplexity API",
    longDescription: "Advanced job matching system that analyzes portfolios and matches candidates with relevant opportunities using multi-agent AI systems.",
    technologies: ["Python", "CrewAI", "Perplexity API", "FastAPI", "React"],
    features: ["Portfolio Analysis", "Job Matching", "AI Recommendations", "Real-time Updates"],
    category: "AI",
    status: "Completed",
    year: 2024
  },
  // ... more projects
];
```

### GitHub Integration Model

```typescript
interface GitHubService {
  username: string;
  apiEndpoint: string;
  
  fetchUserData(): Promise<GitHubUser>;
  fetchRepositories(): Promise<Repository[]>;
  fetchUserStats(): Promise<GitHubStats>;
  
  // Caching and error handling
  cache: Map<string, any>;
  retryPolicy: RetryConfig;
}

interface GitHubUser {
  login: string;
  name: string;
  bio: string;
  location: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}
```

## Error Handling

### Error Handling Strategy

```typescript
interface ErrorBoundary {
  // 3D Scene errors
  handle3DRenderError(error: Error): void;
  handleWebGLError(error: Error): void;
  
  // API errors
  handleGitHubAPIError(error: APIError): void;
  handleNetworkError(error: NetworkError): void;
  
  // PDF generation errors
  handlePDFGenerationError(error: Error): void;
  
  // Fallback strategies
  provideFallbackContent(): React.ReactNode;
  enableGracefulDegradation(): void;
}

// Error types
type ErrorType = 
  | 'WEBGL_NOT_SUPPORTED'
  | 'GITHUB_API_RATE_LIMIT'
  | 'GITHUB_API_UNAVAILABLE'
  | 'PDF_GENERATION_FAILED'
  | 'NETWORK_ERROR'
  | 'PERFORMANCE_DEGRADATION';

interface ErrorHandlingConfig {
  retryAttempts: number;
  retryDelay: number;
  fallbackEnabled: boolean;
  gracefulDegradation: boolean;
}
```

### Fallback Strategies

1. **3D Scene Fallbacks**:
   - WebGL not supported → Static background with CSS animations
   - Performance issues → Reduced particle count and simplified models
   - Mobile devices → 2D animated background

2. **GitHub API Fallbacks**:
   - Rate limit exceeded → Cached data with timestamp
   - API unavailable → Static project showcase
   - Network error → Offline mode with essential information

3. **PDF Generation Fallbacks**:
   - Generation fails → Link to online resume
   - Browser compatibility → Alternative download format

## Testing Strategy

### Testing Pyramid

```mermaid
graph TB
    A[E2E Tests] --> B[Integration Tests]
    B --> C[Component Tests]
    C --> D[Unit Tests]
    
    A --> E[Cypress/Playwright]
    B --> F[React Testing Library]
    C --> G[Jest + RTL]
    D --> H[Jest + Vitest]
```

### Test Categories

1. **Unit Tests**:
   - GitHub API service functions
   - PDF generation utilities
   - Data transformation functions
   - Utility functions and helpers

2. **Component Tests**:
   - Individual React components
   - 3D scene components
   - Form interactions
   - Responsive behavior

3. **Integration Tests**:
   - GitHub API integration
   - 3D scene rendering
   - PDF generation workflow
   - Cross-component interactions

4. **End-to-End Tests**:
   - Complete user journeys
   - Mobile responsiveness
   - Performance benchmarks
   - Accessibility compliance

### Performance Testing

```typescript
interface PerformanceMetrics {
  // Core Web Vitals
  LCP: number; // Largest Contentful Paint
  FID: number; // First Input Delay
  CLS: number; // Cumulative Layout Shift
  
  // 3D Performance
  FPS: number; // Frames per second
  drawCalls: number; // WebGL draw calls
  memoryUsage: number; // GPU memory usage
  
  // Loading Performance
  TTFB: number; // Time to First Byte
  TTI: number; // Time to Interactive
  bundleSize: number; // JavaScript bundle size
}

interface PerformanceTargets {
  LCP: 2.5; // seconds
  FID: 100; // milliseconds
  CLS: 0.1; // score
  FPS: 60; // minimum on desktop
  mobileOptimization: true;
}
```

### Accessibility Testing

- **WCAG 2.1 AA Compliance**: Color contrast, keyboard navigation, screen reader support
- **3D Accessibility**: Alternative content for users who cannot view 3D scenes
- **Mobile Accessibility**: Touch targets, gesture alternatives
- **Performance Accessibility**: Reduced motion preferences, data usage considerations

### Browser Compatibility

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **WebGL Support**: Graceful degradation for unsupported browsers
- **Mobile Browsers**: iOS Safari 14+, Chrome Mobile 90+
- **Feature Detection**: Progressive enhancement approach

This design provides a comprehensive foundation for building Dan Trevor Matovu's 3D portfolio website, ensuring scalability, maintainability, and excellent user experience across all devices while showcasing his AI development expertise through innovative 3D interactions and real-time GitHub integration.