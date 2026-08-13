import React, { createContext, useContext, useEffect, useState } from 'react'

export type Role = 'member' | 'president_of_club' | 'college_admin'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  year?: string
  club?: string
}

interface RegisterInput {
  name: string
  email: string
  password: string
  year?: string
}

interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => Promise<User>
  logout: () => void
  // Public registration only accepts name/email/password/year and will always create a `member` account
  register: (u: RegisterInput) => Promise<User>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const MOCK_USERS_KEY = 'mock_users_v1'
const CURRENT_KEY = 'current_user_v1'

const seedUsers = (): Array<{ id: string; name: string; email: string; password: string; role: Role; year?: string; club?: string }> => {
  return [
    { id: 'u1', name: 'Alice Student', email: 'alice@student.edu', password: 'password', role: 'member', year: '2' },
    { id: 'u2', name: 'Bob President', email: 'bob@club.edu', password: 'password', role: 'president_of_club', year: '3', club: 'Robotics Club' },
    { id: 'u3', name: 'Carol Admin', email: 'admin@college.edu', password: 'password', role: 'college_admin', year: 'Staff' },
  ]
}

function getStoredUsers() {
  const raw = localStorage.getItem(MOCK_USERS_KEY)
  if (!raw) {
    const s = seedUsers()
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(s))
    return s
  }
  try {
    return JSON.parse(raw)
  } catch {
    const s = seedUsers()
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(s))
    return s
  }
}

export function getMockUsersPublic(): User[] {
  return getStoredUsers().map((u: any) => ({ id: u.id, name: u.name, email: u.email, role: u.role, year: u.year, club: u.club }))
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem(CURRENT_KEY)
    if (!raw) return null
    try {
      return JSON.parse(raw)
    } catch {
      return null
    }
  })

  useEffect(() => {
    // ensure users seeded
    getStoredUsers()
  }, [])

  const login = async (email: string, password: string) => {
    const users = getStoredUsers()
    const found = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) throw new Error('Invalid credentials')
    const publicUser: User = { id: found.id, name: found.name, email: found.email, role: found.role, year: found.year, club: found.club }
    setUser(publicUser)
    localStorage.setItem(CURRENT_KEY, JSON.stringify(publicUser))
    return publicUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(CURRENT_KEY)
  }

  const register = async (u: RegisterInput) => {
    const users = getStoredUsers()
    if (users.find((x: any) => x.email.toLowerCase() === u.email.toLowerCase())) {
      throw new Error('Email already registered')
    }
    const id = 'u' + Math.random().toString(36).slice(2, 9)
    // Always create public accounts as plain 'member' with no club assigned
    const newUser = { id, name: u.name, email: u.email, password: u.password, role: 'member' as Role, year: u.year, club: undefined }
    users.push(newUser)
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
    const publicUser: User = { id, name: u.name, email: u.email, role: 'member', year: u.year }
    setUser(publicUser)
    localStorage.setItem(CURRENT_KEY, JSON.stringify(publicUser))
    return publicUser
  }

  return <AuthContext.Provider value={{ user, login, logout, register }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export default AuthProvider
