'use client'

import { useState, useEffect } from 'react'
import { authService } from '@/services/authService'
import { User } from '@/types'
import { useRouter } from 'next/navigation'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    loadUser()
  }, [])

  const loadUser = async () => {
    try {
      if (authService.isAuthenticated()) {
        const currentUser = await authService.getCurrentUser()
        setUser(currentUser)
      }
    } catch (error) {
      console.error('Error loading user:', error)
      // If there's an error getting the user, clear the token
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token')
      }
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
      setUser(null)
      router.push('/')
    } catch (error) {
      console.error('Error during logout:', error)
    }
  }

  return {
    user,
    loading,
    isAuthenticated: !!user,
    logout,
    refreshUser: loadUser
  }
}
