"use client"

import { useState, useEffect } from "react"

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = sessionStorage.getItem("authToken")
    setIsLoggedIn(!!token)
  }, [])

  const logout = () => {
    sessionStorage.removeItem("authToken")
    setIsLoggedIn(false)
    window.location.reload()
  }

  const login = (token: string) => {
    sessionStorage.setItem("authToken", token)
    setIsLoggedIn(true)
  }

  return {
    isLoggedIn,
    login,
    logout,
  }
}
