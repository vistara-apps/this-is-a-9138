import React, { createContext, useContext, useState, useEffect } from 'react'

interface User {
  userId: string
  email: string
  role: 'customer' | 'barber'
  firstName: string
  lastName: string
  phoneNumber?: string
  profilePictureUrl?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string, role: 'customer' | 'barber') => Promise<void>
  logout: () => void
  register: (userData: Omit<User, 'userId'> & { password: string }) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
  }, [])

  const login = async (email: string, password: string, role: 'customer' | 'barber') => {
    // Simulate API call
    const mockUser: User = {
      userId: Math.random().toString(36),
      email,
      role,
      firstName: role === 'customer' ? 'John' : 'Mike',
      lastName: role === 'customer' ? 'Doe' : 'Barber',
      phoneNumber: '+1234567890',
    }
    
    setUser(mockUser)
    setIsAuthenticated(true)
    localStorage.setItem('user', JSON.stringify(mockUser))
  }

  const register = async (userData: Omit<User, 'userId'> & { password: string }) => {
    // Simulate API call
    const { password, ...userWithoutPassword } = userData
    const newUser: User = {
      ...userWithoutPassword,
      userId: Math.random().toString(36),
    }
    
    setUser(newUser)
    setIsAuthenticated(true)
    localStorage.setItem('user', JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}