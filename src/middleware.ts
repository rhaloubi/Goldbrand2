import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  
  // Admin routes logic
  if (pathname === '/admin') {
    const token = request.cookies.get('authToken')?.value
    if (token) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }
    return NextResponse.next()
  }
  
  // Check if it's an admin route (but not the login page)
  const isAdminRoute = pathname.startsWith('/admin') && pathname !== '/admin'
  
  if (isAdminRoute) {
    const token = request.cookies.get('authToken')?.value
    
    if (!token) {
      const response = NextResponse.redirect(new URL('/admin', request.url))
      response.cookies.delete('authToken')
      return response
    }
    
    try {
      // Verify admin token
      const verifyUrl = new URL('/api/admin/verify', request.url)
      const verifyResponse = await fetch(verifyUrl, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      
      if (!verifyResponse.ok) {
        const response = NextResponse.redirect(new URL('/admin', request.url))
        response.cookies.delete('authToken')
        return response
      }
      
      // If verification successful, add the token to the request headers
      const response = NextResponse.next()
      response.headers.set('Authorization', `Bearer ${token}`)
      return response
      
    } catch (error) {
      // On error, clear cookie and redirect to admin login
      const response = NextResponse.redirect(new URL('/admin', request.url))
      response.cookies.delete('authToken')
      return response
    }
  }
  
  // User protected routes logic
  const isUserProtectedRoute = [
    '/profile',
    '/wishlist'
  ].some(route => pathname.startsWith(route))
  
  if (isUserProtectedRoute) {
    const token = request.cookies.get('authToken')
    
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/user/verify`, {
        headers: {
          'Authorization': `Bearer ${token.value}`
        },
      })
      const data = await response.json()
      
      if (!data.success || !data.data) {
        const redirectResponse = NextResponse.redirect(new URL('/login', request.url))
        redirectResponse.cookies.delete('authToken')
        return redirectResponse
      }
      
    } catch (error) {
      console.error('User auth verification error:', error)
      const redirectResponse = NextResponse.redirect(new URL('/login', request.url))
      redirectResponse.cookies.delete('authToken')
      return redirectResponse
    }
  }
  
  return NextResponse.next()
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    '/admin/:path*',
    '/admin',
    '/profile/:path*',
    '/wishlist/:path*'
  ]
}