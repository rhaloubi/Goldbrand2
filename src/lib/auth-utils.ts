import Cookies from 'js-cookie'

export const getAuthToken = () => {
  return Cookies.get('authToken')
}

export const verifyAuth = async () => {
  const token = getAuthToken()
  if (!token) return false

  try {
    const response = await fetch('/api/user/verify', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    return response.ok
  } catch (error) {
    console.error('Auth verification error:', error)
    return false
  }
}