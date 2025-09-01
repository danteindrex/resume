import { Repository, GitHubUser, GitHubStats } from '@/types'

const GITHUB_API_URL = 'https://api.github.com'
const USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'danteindrex'

// Cache for API responses
const cache = new Map<string, { data: any; timestamp: number }>()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

interface GitHubService {
  fetchUserData(): Promise<GitHubUser>
  fetchRepositories(): Promise<Repository[]>
  fetchUserStats(): Promise<GitHubStats>
}

class GitHubAPIService implements GitHubService {
  private async fetchWithCache<T>(url: string, cacheKey: string): Promise<T> {
    // Check cache first
    const cached = cache.get(cacheKey)
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data
    }

    try {
      const response = await fetch(url, {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Dan-Portfolio-Website'
        }
      })

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      // Cache the response
      cache.set(cacheKey, { data, timestamp: Date.now() })
      
      return data
    } catch (error) {
      console.error(`Error fetching ${cacheKey}:`, error)
      
      // Return cached data if available, even if expired
      const cached = cache.get(cacheKey)
      if (cached) {
        return cached.data
      }
      
      throw error
    }
  }

  async fetchUserData(): Promise<GitHubUser> {
    return this.fetchWithCache<GitHubUser>(
      `${GITHUB_API_URL}/users/${USERNAME}`,
      'user-data'
    )
  }

  async fetchRepositories(): Promise<Repository[]> {
    const repos = await this.fetchWithCache<Repository[]>(
      `${GITHUB_API_URL}/users/${USERNAME}/repos?sort=updated&per_page=100`,
      'repositories'
    )

    // Filter and sort repositories
    return repos
      .filter(repo => !repo.fork && repo.description) // Filter out forks and repos without descriptions
      .sort((a, b) => {
        // Prioritize AI and automation projects
        const aIsAI = this.isAIProject(a)
        const bIsAI = this.isAIProject(b)
        
        if (aIsAI && !bIsAI) return -1
        if (!aIsAI && bIsAI) return 1
        
        // Then sort by stars
        return b.stargazers_count - a.stargazers_count
      })
      .slice(0, 12) // Limit to top 12 repositories
  }

  private isAIProject(repo: Repository): boolean {
    const aiKeywords = [
      'ai', 'ml', 'machine-learning', 'deep-learning', 'neural', 'gpt', 
      'langchain', 'crewai', 'tensorflow', 'pytorch', 'automation', 
      'intelligent', 'bot', 'chatbot', 'nlp', 'computer-vision'
    ]
    
    const text = `${repo.name} ${repo.description} ${repo.topics.join(' ')}`.toLowerCase()
    return aiKeywords.some(keyword => text.includes(keyword))
  }

  async fetchUserStats(): Promise<GitHubStats> {
    const [user, repos] = await Promise.all([
      this.fetchUserData(),
      this.fetchRepositories()
    ])

    const languages: Record<string, number> = {}
    let totalStars = 0
    let totalForks = 0

    repos.forEach(repo => {
      totalStars += repo.stargazers_count
      totalForks += repo.forks_count
      
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1
      }
    })

    return {
      public_repos: user.public_repos,
      followers: user.followers,
      following: user.following,
      total_stars: totalStars,
      total_forks: totalForks,
      languages
    }
  }
}

// Singleton instance
export const githubService = new GitHubAPIService()

// Fallback data for when API fails
export const FALLBACK_REPOSITORIES: Repository[] = [
  {
    id: 1,
    name: 'deep-jobs',
    description: 'AI-powered job search tool using CrewAI and Perplexity API',
    html_url: 'https://github.com/danteindrex/deep-jobs',
    stargazers_count: 15,
    forks_count: 3,
    language: 'Python',
    topics: ['ai', 'machine-learning', 'crewai', 'job-search'],
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    name: 'egovt-whatsapp-bot',
    description: 'Multi-agent chatbot for government services using LangChain',
    html_url: 'https://github.com/danteindrex/egovt-whatsapp-bot',
    stargazers_count: 12,
    forks_count: 2,
    language: 'Python',
    topics: ['langchain', 'chatbot', 'whatsapp', 'government'],
    updated_at: '2024-01-10T14:20:00Z'
  },
  {
    id: 3,
    name: 'system-gpt',
    description: 'Business automation platform with AI-powered workflows',
    html_url: 'https://github.com/danteindrex/system-gpt',
    stargazers_count: 8,
    forks_count: 1,
    language: 'Python',
    topics: ['gpt', 'automation', 'business', 'ai'],
    updated_at: '2023-12-20T09:15:00Z'
  },
  {
    id: 4,
    name: 'nasa-crop-monitor',
    description: 'Satellite-based crop monitoring using machine learning',
    html_url: 'https://github.com/danteindrex/nasa-crop-monitor',
    stargazers_count: 20,
    forks_count: 5,
    language: 'Python',
    topics: ['nasa', 'satellite', 'machine-learning', 'agriculture'],
    updated_at: '2023-11-30T16:45:00Z'
  }
]

export const FALLBACK_STATS: GitHubStats = {
  public_repos: 25,
  followers: 45,
  following: 30,
  total_stars: 55,
  total_forks: 11,
  languages: {
    'Python': 15,
    'JavaScript': 5,
    'TypeScript': 3,
    'HTML': 2
  }
}

// Hook for using GitHub data with fallback
export async function useGitHubData() {
  try {
    const [repositories, stats] = await Promise.all([
      githubService.fetchRepositories(),
      githubService.fetchUserStats()
    ])
    
    return { repositories, stats, isLoading: false, error: null }
  } catch (error) {
    console.warn('GitHub API failed, using fallback data:', error)
    return { 
      repositories: FALLBACK_REPOSITORIES, 
      stats: FALLBACK_STATS, 
      isLoading: false, 
      error: error as Error 
    }
  }
}