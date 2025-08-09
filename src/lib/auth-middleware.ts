import { cookies } from 'next/headers'
import { clearAuthToken } from './auth-actions'

export async function verifyAuth() {
  const cookieStore = await cookies()
  const token = cookieStore.get('authToken')

  if (!token) {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('userEmail')
      sessionStorage.removeItem('username')
    }
    return null
  }

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000'}/api/user/verify`, {
      headers: {
        'Authorization': `Bearer ${token.value}`
      }
    })

    const data = await response.json()
    if (data.success) {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('userEmail', data.data.email)
        sessionStorage.setItem('username', data.data.username)
        window.dispatchEvent(new Event('authStatusChanged'))
      }
      return data.data
    }
    
    // Clear session and token if verification fails
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('userEmail')
      sessionStorage.removeItem('username')
      window.dispatchEvent(new Event('authStatusChanged'))
    }
    await clearAuthToken()
    return null
  } catch (error) {
    console.error('Auth verification error:', error)
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('userEmail')
      sessionStorage.removeItem('username')
      window.dispatchEvent(new Event('authStatusChanged'))
    }
    await clearAuthToken()
    return null
  }
}