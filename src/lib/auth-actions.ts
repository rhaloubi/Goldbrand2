'use server'

import { cookies } from 'next/headers'

export async function clearAuthToken() {
  const cookieStore = await cookies()
  cookieStore.delete('authToken')
}

export async function verifyAuthToken() {
  const cookieStore = await cookies()
  return cookieStore.get('authToken')
}