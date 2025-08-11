'use server'

import { cookies } from 'next/headers'

export async function verifyAuth() {
  const cookieStore = await cookies()
  const token = cookieStore.get('authToken')

  if (!token) {
    return null
  }

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/user/verify`, {
      headers: {
        'Authorization': `Bearer ${token.value}`
      },
    })

    const data = await response.json()
    
    if (data.success && data.data) {
      return {
        user: data.data,
        token: token.value
      }
    }
    
    return null
    
  } catch (error) {
    console.error('Auth verification error:', error)
    return null
  }
}