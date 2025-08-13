'use server'

import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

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

export async function authMiddleware(request: Request) {
  const pathname = new URL(request.url).pathname
  const isAuthPage = pathname.startsWith('/profile') || pathname.startsWith('/wishlist')

  if (isAuthPage) {
    const auth = await verifyAuth()
    
    if (!auth) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}