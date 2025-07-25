import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Add matcher for specific routes
export const config = {
  matcher: [
    '/admin/:path*',
    '/admin'
  ]
}

export async function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname

  // If it's the login page and we have a token, redirect to admin
  if (path === '/admin') {
    const token = request.cookies.get('authToken')?.value
    if (token) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }
    return NextResponse.next()
  }

  // Check if it's an admin route
  const isAdminRoute = path.startsWith('/admin')

  if (isAdminRoute) {
    const token = request.cookies.get('authToken')?.value

    if (!token) {
      const response = NextResponse.redirect(new URL('/admin', request.url))
      response.cookies.delete('authToken')
      return response
    }

    try {
      // Clone the headers to avoid modifying the original request
      const headers = new Headers(request.headers)
      headers.set('Authorization', `Bearer ${token}`)

      // Verify token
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
      // On error, clear cookie and redirect to login
      const response = NextResponse.redirect(new URL('/admin', request.url))
      response.cookies.delete('authToken')
      return response
    }
  }

  return NextResponse.next()
} 