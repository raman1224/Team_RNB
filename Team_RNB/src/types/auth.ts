export type UserRole = 'student' | 'teacher' | 'admin'

export interface User {
  id: string
  fullName: string
  email: string
  role: UserRole
  avatar?: string
  createdAt: Date
  preferences: {
    language: string
    theme: string
    notifications: boolean
  }
  profile?: {
    bio?: string
    university?: string
    department?: string
    year?: number
    skills?: string[]
    interests?: string[]
  }
  stats?: {
    coursesCompleted: number
    totalXP: number
    badges: number
    studyStreak: number
  }
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupData {
  fullName: string
  email: string
  password: string
  role: UserRole
}

export interface AuthResponse {
  user: User
  token: string
}