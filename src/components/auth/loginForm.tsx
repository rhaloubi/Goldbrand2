"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid"
import Cookies from "js-cookie"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

interface LoginResponse {
  success: boolean
  message?: string
  data?: {
    token: string
    username: string
    email: string
  }
}

interface RateLimitData {
  lastRequest: number
  requestCount: number
  blockedUntil?: number
}

const RATE_LIMIT_KEY = 'login_rate_limit'
const MIN_REQUEST_INTERVAL = 3000 // 3 seconds
const MAX_REQUESTS_PER_HOUR = 10 // More lenient for login attempts
const HOUR_IN_MS = 60 * 60 * 1000 // 1 hour in milliseconds
const BLOCK_DURATION = HOUR_IN_MS // 1 hour block

export default function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [canSubmit, setCanSubmit] = useState(true)
  const [countdown, setCountdown] = useState(0)
  const [blockCountdown, setBlockCountdown] = useState(0)
  const router = useRouter()

  // Check rate limit status on component mount and set up timers
  useEffect(() => {
    checkRateLimit()
    const interval = setInterval(checkRateLimit, 1000)
    return () => clearInterval(interval)
  }, [])

  const getRateLimitData = (): RateLimitData => {
    if (typeof window === 'undefined') return { lastRequest: 0, requestCount: 0 }
    const stored = localStorage.getItem(RATE_LIMIT_KEY)
    if (!stored) {
      return { lastRequest: 0, requestCount: 0 }
    }
    return JSON.parse(stored)
  }

  const setRateLimitData = (data: RateLimitData) => {
    if (typeof window === 'undefined') return
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(data))
  }

  const checkRateLimit = () => {
    const now = Date.now()
    const data = getRateLimitData()

    // Check if currently blocked
    if (data.blockedUntil && now < data.blockedUntil) {
      const remaining = Math.ceil((data.blockedUntil - now) / 1000)
      setBlockCountdown(remaining)
      setCanSubmit(false)
      return
    }

    // Clear block if expired
    if (data.blockedUntil && now >= data.blockedUntil) {
      setRateLimitData({ lastRequest: 0, requestCount: 0 })
      setBlockCountdown(0)
    }

    // Check 3-second cooldown
    if (data.lastRequest && now - data.lastRequest < MIN_REQUEST_INTERVAL) {
      const remaining = Math.ceil((MIN_REQUEST_INTERVAL - (now - data.lastRequest)) / 1000)
      setCountdown(remaining)
      setCanSubmit(false)
    } else {
      setCountdown(0)
      setCanSubmit(true)
    }
  }

  const canMakeRequest = (): { allowed: boolean; reason?: string } => {
    const now = Date.now()
    const data = getRateLimitData()

    // Check if blocked
    if (data.blockedUntil && now < data.blockedUntil) {
      const remainingMinutes = Math.ceil((data.blockedUntil - now) / (60 * 1000))
      return { 
        allowed: false, 
        reason: `Too many login attempts. Please wait ${remainingMinutes} minutes before trying again.` 
      }
    }

    // Check 3-second cooldown
    if (data.lastRequest && now - data.lastRequest < MIN_REQUEST_INTERVAL) {
      return { 
        allowed: false, 
        reason: `Please wait ${Math.ceil((MIN_REQUEST_INTERVAL - (now - data.lastRequest)) / 1000)} seconds before trying again.` 
      }
    }

    // Clean up old requests (older than 1 hour)
    const oneHourAgo = now - HOUR_IN_MS
    if (data.lastRequest < oneHourAgo) {
      setRateLimitData({ lastRequest: 0, requestCount: 0 })
      return { allowed: true }
    }

    // Check hourly limit
    if (data.requestCount >= MAX_REQUESTS_PER_HOUR) {
      // Block for 1 hour
      const blockedUntil = now + BLOCK_DURATION
      setRateLimitData({ ...data, blockedUntil })
      return { 
        allowed: false, 
        reason: `Maximum login attempts exceeded. Please wait 1 hour before trying again.` 
      }
    }

    return { allowed: true }
  }

  const showToast = (type: 'success' | 'error', title: string, description: string, action?: any) => {
    // Use setTimeout to ensure toast shows immediately without layout delays
    setTimeout(() => {
      if (type === 'success') {
        toast.success(title, {
          description,
          action,
          style: {
            background: "#000000",
            color: "#ffffff",
            border: "1px solid #fbbf24",
            fontFamily: "'Formula Condensed', sans-serif",
          },
        })
      } else {
        toast.error(title, {
          description,
          style: {
            background: "#000000",
            color: "#ffffff",
            border: "1px solid #fbbf24",
          },
        })
      }
    }, 0)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    const rateLimitCheck = canMakeRequest()
    if (!rateLimitCheck.allowed) {
      setError(rateLimitCheck.reason!)
      showToast('error', "Rate limit exceeded ⏰", rateLimitCheck.reason!)
      return
    }

    setLoading(true)

    try {
      // Update rate limit data
      const now = Date.now()
      const data = getRateLimitData()
      
      // Reset count if it's been more than an hour
      const newCount = (now - data.lastRequest > HOUR_IN_MS) ? 1 : data.requestCount + 1
      
      setRateLimitData({
        lastRequest: now,
        requestCount: newCount,
      })

      const response = await fetch("/api/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      })

      const data_response = (await response.json()) as LoginResponse

      if (response.ok && data_response.success && data_response.data) {
        const { token, username, email } = data_response.data

        // Store token in cookie with 23-hour expiry
        Cookies.set('authToken', token, {
          expires: 23/24, // 23 hours in days
          path: '/',
          sameSite: 'strict',
          secure: process.env.NODE_ENV === 'production'
        })

        // Show success toast immediately
        showToast('success', "Login successful! 🎉", `Welcome back, ${username}!`)

        // Dispatch auth status change event
          window.dispatchEvent(new Event("authStatusChanged"))

        // Redirect after a short delay
          router.push("/")
      } else {
        const errorMessage = data_response.message ?? "Login failed"
        setError(errorMessage)
        showToast('error', "Login failed ❌", errorMessage)
      }
    } catch (error) {
      console.error("Login error:", error)
      const errorMessage = "An error occurred. Please try again."
      setError(errorMessage)
      showToast('error', "Connection error 🔌", errorMessage)
    } finally {
      setLoading(false)
      checkRateLimit() // Refresh rate limit status
    }
  }

  const formatTime = (seconds: number): string => {
    if (seconds >= 60) {
      const minutes = Math.floor(seconds / 60)
      const remainingSeconds = seconds % 60
      return `${minutes}m ${remainingSeconds}s`
    }
    return `${seconds}s`
  }

  const isFormDisabled = loading || !canSubmit || blockCountdown > 0

  return (
    <div className="md:w-1/2 w-full h-[80vh] sm:h-full flex flex-col justify-center p-8 md:p-12 bg-black">
      <form onSubmit={handleLogin} className="space-y-6 w-full">
        <h2 className="text-[50px] text-center font-bold md:text-[60px] mb-[50px] text-white">YOUR ACCOUNT</h2>

        {/* Rate limit warning */}
        {(countdown > 0 || blockCountdown > 0) && (
          <div className="bg-yellow-900 border border-yellow-300 text-yellow-100 px-4 py-3 rounded mb-4">
            {blockCountdown > 0 ? (
              <p className="text-center">
                ⏰ Too many attempts. Please wait {formatTime(blockCountdown)} before trying again.
              </p>
            ) : (
              <p className="text-center">
                ⏱️ Please wait {countdown} seconds before submitting again.
              </p>
            )}
          </div>
        )}



        <div className="mb-4">
          <label className="block text-white text-xl font-bold mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ fontFamily: "'Formula Condensed', sans-serif" }}
            className="shadow appearance-none border-b border-r text-xl border-yellow-300 rounded w-full bg-black py-5 md:py-3 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-yellow-400 transition-colors"
            placeholder="Enter your email"
            required
            disabled={isFormDisabled}
          />
        </div>

        <div className="mb-6 relative">
          <label className="block text-white text-xl font-bold mb-2">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ fontFamily: "'Formula Condensed', sans-serif" }}
            className="shadow appearance-none border-b border-r md:py-3 text-xl border-yellow-300 rounded w-full bg-black py-5 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-yellow-400 transition-colors"
            placeholder="Enter your password"
            required
            disabled={isFormDisabled}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[67px] transform -translate-y-1/2 text-yellow-300 hover:text-yellow-400 transition-colors disabled:opacity-50"
            disabled={isFormDisabled}
          >
            {showPassword ? <EyeSlashIcon className="h-8 w-8" /> : <EyeIcon className="h-8 w-8" />}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-green-500 text-black font-bold py-2 px-8 md:px-6 rounded focus:outline-none focus:shadow-outline transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            disabled={isFormDisabled}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className='text-[24px]'>Logging in...</span>
              </>
            ) : (
              <span className='text-[24px]'>
                {blockCountdown > 0 
                  ? `BLOCKED (${formatTime(blockCountdown)})` 
                  : countdown > 0 
                    ? `WAIT (${countdown}s)` 
                    : "LOGIN"
                }
              </span>
            )}
          </button>
        </div>
      </form>

      <div className="mt-6 pt-5 md:mt-[100px] flex justify-between border-t border-light-800 text-light-800 font-bold">
        <button
          type="button"
          className="hover:underline text-[17px] md:text-[20px] hover:text-yellow-300 transition-colors"
          disabled={isFormDisabled}
        >
          <span>FORGOTTEN PASSWORD?</span>
        </button>
        <Link
          href="/register"
          className="hover:underline text-[17px] md:text-[20px] hover:text-yellow-300 transition-colors"
        >
          <span>CREATE AN ACCOUNT</span>
        </Link>
      </div>
    </div>
  )
}