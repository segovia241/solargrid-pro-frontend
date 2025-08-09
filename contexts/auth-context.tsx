"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User } from "@/types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  isLoading: boolean
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data
const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@solargrid.com",
    name: "Carlos Administrador",
    role: "admin",
    avatar: "/placeholder.svg?height=40&width=40",
    preferences: {
      theme: "light",
      language: "es",
      notifications: {
        email: true,
        push: true,
        sound: true,
        criticalAlerts: true,
        warningAlerts: true,
        infoAlerts: false,
        maintenanceReminders: true,
      },
      dashboard: {
        refreshInterval: 30,
        defaultView: "grid",
        chartsTheme: "light",
        showPredictions: true,
        compactMode: false,
      },
    },
    createdAt: "2023-01-15T10:00:00Z",
    lastLogin: "2024-01-15T14:30:00Z",
  },
  {
    id: "2",
    email: "operator@solargrid.com",
    name: "María Operadora",
    role: "operator",
    avatar: "/placeholder.svg?height=40&width=40",
    preferences: {
      theme: "dark",
      language: "es",
      notifications: {
        email: true,
        push: true,
        sound: false,
        criticalAlerts: true,
        warningAlerts: true,
        infoAlerts: true,
        maintenanceReminders: false,
      },
      dashboard: {
        refreshInterval: 15,
        defaultView: "list",
        chartsTheme: "dark",
        showPredictions: false,
        compactMode: true,
      },
    },
    createdAt: "2023-03-20T09:00:00Z",
    lastLogin: "2024-01-15T13:45:00Z",
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem("solargrid_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("Error parsing stored user:", error)
        localStorage.removeItem("solargrid_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in real app, this would call /api/auth/login
    const foundUser = mockUsers.find((u) => u.email === email)

    if (foundUser && password === "password123") {
      const updatedUser = {
        ...foundUser,
        lastLogin: new Date().toISOString(),
      }
      setUser(updatedUser)
      localStorage.setItem("solargrid_user", JSON.stringify(updatedUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("solargrid_user")
    // In real app, would call /api/auth/logout
  }

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem("solargrid_user", JSON.stringify(updatedUser))
      // In real app, would call /api/users/profile
    }
  }

  const value: AuthContextType = {
    user,
    login,
    logout,
    updateUser,
    isLoading,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
