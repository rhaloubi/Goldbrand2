'use client'

import { useEffect } from 'react'
import { toast } from 'sonner'
import Cookies from 'js-cookie'

interface AuthHandlerProps {
  authResult: {
    user: unknown
    token: string
  } | null
  shouldShowError?: boolean
}

export default function AuthHandler({ authResult, shouldShowError = false }: AuthHandlerProps) {
  useEffect(() => {
    if (authResult?.user) {
      // Store user data in sessionStorage if auth is successful
      sessionStorage.setItem('username', authResult.user.username)
      sessionStorage.setItem('userEmail', authResult.user.email)
    } else {
      // Clear session storage if auth failed
      sessionStorage.removeItem('username')
      sessionStorage.removeItem('userEmail')
      
      // Clear client-side cookie
      Cookies.remove('authToken', { path: '/' })
      
      // Show error toast only if explicitly requested
      if (shouldShowError) {
        toast.error("Session expired", {
          description: "Your session has expired. Please log in again.",
          style: {
            background: "#000000",
            color: "#ffffff",
            border: "1px solid #fbbf24",
          },
        })
      }
    }
  }, [authResult, shouldShowError])

  return null
}

// Hook for client-side auth verification
export function useAuthVerification() {
  const verifyClientAuth = async () => {
    const token = Cookies.get('authToken')
    
    if (!token) {
      return null
    }

    try {
      const response = await fetch('/api/user/verify', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()
      
      if (data.success && data.data) {
        // Update sessionStorage
        sessionStorage.setItem('username', data.data.username)
        sessionStorage.setItem('userEmail', data.data.email)
        return data.data
      }
      
      // Clear session and cookie if verification fails
      sessionStorage.removeItem('username')
      sessionStorage.removeItem('userEmail')
      Cookies.remove('authToken')
      
      toast.error("Session expired", {
        description: "Your session has expired. Please log in again.",
        style: {
          background: "#000000",
          color: "#ffffff",
          border: "1px solid #fbbf24",
        },
      })
      
      return null
    } catch (error) {
      console.error('Client auth verification error:', error)
      
      // Clear session and cookie on error
      sessionStorage.removeItem('username')
      sessionStorage.removeItem('userEmail')
      Cookies.remove('authToken')
      
      toast.error("Authentication error", {
        description: "There was a problem verifying your session. Please try logging in again.",
        style: {
          background: "#000000",
          color: "#ffffff",
          border: "1px solid #fbbf24",
        },
      })
      
      return null
    }
  }

  return { verifyClientAuth }
}