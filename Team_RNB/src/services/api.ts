import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'
import { User, LoginCredentials, SignupData, AuthResponse } from '../types/auth'

const API_BASE: string = import.meta.env.VITE_API_URL || '/api'

const api: AxiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config: AxiosRequestConfig) => {
  const token = localStorage.getItem('authToken')
  if (token && config.headers) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (_error) => {
    if (_error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/auth'
    }
    return Promise.reject(_error)
  }
)

// -------- AUTH API --------
export const authAPI = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/login', credentials)
      return response.data
    } catch (_error) {
      // Mock user for development
      if (credentials.email === 'student@edusphere.com' && credentials.password === 'password123') {
        const mockUser: User = {
          id: 'mock-student-1',
          fullName: 'John Doe',
          email: credentials.email,
          role: 'student',
          avatar: 'https://ui-avatars.com/api/?name=John+Doe',
          createdAt: new Date(),
          preferences: { language: 'en', theme: 'light', notifications: true },
          profile: {
            bio: 'CS student passionate about AI & web dev',
            university: 'Tribhuvan University',
            department: 'Computer Science',
            year: 3,
            skills: ['JavaScript','React','Python','Machine Learning'],
            interests: ['AI','Web Development','Data Science']
          },
          stats: { coursesCompleted: 12, totalXP: 2450, badges: 8, studyStreak: 15 }
        }
        return { user: mockUser, token: 'mock-token-' + Date.now() }
      }
      throw new Error('Invalid credentials')
    }
  },

  async signup(userData: SignupData): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/signup', userData)
      return response.data
    } catch (_error) {
      const mockUser: User = {
        id: 'mock-user-' + Date.now(),
        fullName: userData.fullName,
        email: userData.email,
        role: userData.role,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.fullName)}`,
        createdAt: new Date(),
        preferences: { language: 'en', theme: 'light', notifications: true },
        stats: { coursesCompleted: 0, totalXP: 0, badges: 0, studyStreak: 0 }
      }
      return { user: mockUser, token: 'mock-token-' + Date.now() }
    }
  },

  async me(token: string): Promise<User> {
    try {
      const response = await api.get<User>('/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      return response.data
    } catch (_error) {
      return {
        id: 'mock-user-1',
        fullName: 'John Doe',
        email: 'student@edusphere.com',
        role: 'student',
        avatar: 'https://ui-avatars.com/api/?name=John+Doe',
        createdAt: new Date(),
        preferences: { language: 'en', theme: 'light', notifications: true },
        stats: { coursesCompleted: 12, totalXP: 2450, badges: 8, studyStreak: 15 }
      }
    }
  },

  async logout(): Promise<void> {
    try { await api.post('/auth/logout') } catch (_error) {} 
    finally { localStorage.removeItem('authToken') }
  }
}

// -------- LIBRARY API --------
export const libraryAPI = {
  async search(query: string, filters?: Record<string, unknown>) {
    try { const response = await api.get('/library/search', { params: { q: query, ...filters } }); return response.data }
    catch (_error) { 
      return { results: [], total: 0 } 
    }
  },
  async getCategories(): Promise<string[]> {
    try { const response = await api.get<string[]>('/library/categories'); return response.data }
    catch (_error) { return ['Computer Science','Math','Physics','Chemistry'] }
  },
  async getPopular() {
    try { const response = await api.get('/library/popular'); return response.data }
    catch (_error) { return [] }
  }
}

// -------- AI API --------
export const aiAPI = {
  async chat(message: string, context: Record<string, unknown> = {}) {
    try { const response = await api.post('/ai/chat', { message, context }); return response.data }
    catch (_error) { return { response: 'This is a mock AI response.', suggestions: [] } }
  },
  async generateQuiz(topic: string, difficulty: 'easy'|'medium'|'hard' = 'medium') {
    try { const response = await api.post('/ai/quiz', { topic, difficulty }); return response.data }
    catch (_error) { return { questions: [] } }
  }
}

// -------- DASHBOARD API --------
export const dashboardAPI = {
  async getStats(userId: string) {
    try { const response = await api.get(`/dashboard/stats/${userId}`); return response.data }
    catch (_error) { return { coursesEnrolled:0,coursesCompleted:0,totalXP:0,currentStreak:0 } }
  },
  async getRecentActivity(userId: string) {
    try { const response = await api.get(`/dashboard/activity/${userId}`); return response.data }
    catch (_error) { return [] }
  }
}

export default api
