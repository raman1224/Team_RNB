import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, AuthState, UserRole } from '../types/auth'

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>
  signup: (userData: { fullName: string; email: string; password: string; role: UserRole }) => Promise<void>
  logout: () => void
  googleAuth: () => Promise<void>
  githubAuth: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  })

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('authToken')
      if (token) {
        // For mock purposes, we'll create a mock user
        const mockUser: User = {
          id: 'mock-user-123',
          fullName: 'John Doe',
          email: 'john@example.com',
          role: 'student',
          avatar: 'https://ui-avatars.com/api/?name=John+Doe',
          createdAt: new Date(),
          preferences: { language: 'en', theme: 'light', notifications: true },
        }
        setAuthState({ user: mockUser, isAuthenticated: true, isLoading: false })
      } else {
        setAuthState({ user: null, isAuthenticated: false, isLoading: false })
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('authToken')
      setAuthState({ user: null, isAuthenticated: false, isLoading: false })
    }
  }

  const login = async (email: string, password: string) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }))
      
      // Mock login - remove when real API is available
      if (!email || !password) {
        throw new Error('Please enter email and password')
      }
      
      await new Promise(resolve => setTimeout(resolve, 1000)) // simulate delay
      
      const mockUser: User = {
        id: 'mock-user-' + Date.now(),
        fullName: 'John Doe',
        email: email,
        role: 'student',
        avatar: 'https://ui-avatars.com/api/?name=John+Doe',
        createdAt: new Date(),
        preferences: { language: 'en', theme: 'light', notifications: true },
      }
      const mockToken = 'mock-token-' + Date.now()
      localStorage.setItem('authToken', mockToken)
      setAuthState({ user: mockUser, isAuthenticated: true, isLoading: false })
    } catch (error) {
      setAuthState(prev => ({ ...prev, isLoading: false }))
      throw new Error('Login failed. Please check your credentials and try again.')
    }
  }

  const signup = async (userData: { fullName: string; email: string; password: string; role: UserRole }) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }))
      
      // Mock signup - remove when real API is available
      if (!userData.fullName || !userData.email || !userData.password) {
        throw new Error('Please fill in all fields')
      }
      
      await new Promise(resolve => setTimeout(resolve, 1000)) // simulate delay
      
      const mockUser: User = {
        id: 'mock-user-' + Date.now(),
        fullName: userData.fullName,
        email: userData.email,
        role: userData.role,
        avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userData.fullName),
        createdAt: new Date(),
        preferences: { language: 'en', theme: 'light', notifications: true },
      }
      const mockToken = 'mock-token-' + Date.now()
      localStorage.setItem('authToken', mockToken)
      setAuthState({ user: mockUser, isAuthenticated: true, isLoading: false })
    } catch (error) {
      setAuthState(prev => ({ ...prev, isLoading: false }))
      throw new Error('Signup failed. Please try again with valid information.')
    }
  }

  const googleAuth = async () => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }))
      await new Promise(resolve => setTimeout(resolve, 1000)) // simulate delay
      
      const mockUser: User = {
        id: 'google-user-' + Date.now(),
        fullName: 'Google User',
        email: 'user@gmail.com',
        role: 'student',
        avatar: 'https://ui-avatars.com/api/?name=Google+User',
        createdAt: new Date(),
        preferences: { language: 'en', theme: 'light', notifications: true },
      }
      const mockToken = 'mock-google-token-' + Date.now()
      localStorage.setItem('authToken', mockToken)
      setAuthState({ user: mockUser, isAuthenticated: true, isLoading: false })
    } catch (error) {
      setAuthState(prev => ({ ...prev, isLoading: false }))
      throw new Error('Google authentication failed. Please try again.')
    }
  }

  const githubAuth = async () => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }))
      await new Promise(resolve => setTimeout(resolve, 1000)) // simulate delay
      
      const mockUser: User = {
        id: 'github-user-' + Date.now(),
        fullName: 'GitHub User',
        email: 'user@github.com',
        role: 'student',
        avatar: 'https://ui-avatars.com/api/?name=GitHub+User',
        createdAt: new Date(),
        preferences: { language: 'en', theme: 'light', notifications: true },
      }
      const mockToken = 'mock-github-token-' + Date.now()
      localStorage.setItem('authToken', mockToken)
      setAuthState({ user: mockUser, isAuthenticated: true, isLoading: false })
    } catch (error) {
      setAuthState(prev => ({ ...prev, isLoading: false }))
      throw new Error('GitHub authentication failed. Please try again.')
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    setAuthState({ user: null, isAuthenticated: false, isLoading: false })
  }

  const updateUser = (userData: Partial<User>) => {
    setAuthState(prev => ({ ...prev, user: prev.user ? { ...prev.user, ...userData } : null }))
  }

  const value: AuthContextType = { 
    ...authState, 
    login, 
    signup, 
    logout, 
    googleAuth, 
    githubAuth,
    updateUser 
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}