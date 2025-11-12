import { create } from 'zustand'
import api from '@/lib/api'

interface User {
  _id: string
  name: string
  email: string
  role: 'User' | 'Admin'
}

interface AuthStore {
  user: User | null
  isLoading: boolean
  setUser: (user: User | null) => void
  login: (token: string) => Promise<void>
  logout: () => Promise<void>
  fetchUser: () => Promise<void>
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  
  login: async (token: string) => {
    localStorage.setItem('token', token)
    try {
      const res = await api.get('/auth/me')
      set({ user: res.data.user, isLoading: false })
    } catch (error) {
      localStorage.removeItem('token')
      set({ user: null, isLoading: false })
    }
  },
  
  logout: async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
    } finally {
      localStorage.removeItem('token')
      set({ user: null })
    }
  },
  
  fetchUser: async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      set({ user: null, isLoading: false })
      return
    }
    
    try {
      const res = await api.get('/auth/me')
      set({ user: res.data.user, isLoading: false })
    } catch (error) {
      localStorage.removeItem('token')
      set({ user: null, isLoading: false })
    }
  },
}))
