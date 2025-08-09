"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid"
import { toast } from "sonner"

interface LoginResponse {
  success: boolean
  message?: string
  data?: {
    username: string
    email: string
  }
}

interface RateLimitData {
  lastRequest: number
  requestCount: number
  blockedUntil?: number
}

const RATE_LIMIT_KEY = 'register_rate_limit'
const MIN_REQUEST_INTERVAL = 3000 // 3 seconds
const MAX_REQUESTS_PER_HOUR = 5
const HOUR_IN_MS = 60 * 60 * 1000 // 1 hour in milliseconds
const BLOCK_DURATION = HOUR_IN_MS // 1 hour block

export default function RegisterForm() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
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
    const stored = localStorage.getItem(RATE_LIMIT_KEY)
    if (!stored) {
      return { lastRequest: 0, requestCount: 0 }
    }
    return JSON.parse(stored) as RateLimitData
  }

  const setRateLimitData = (data: RateLimitData) => {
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
        reason: `Too many registration attempts. Please wait ${remainingMinutes} minutes before trying again.` 
      }
    }

    // Check 3-second cooldown
    if (data.lastRequest && now - data.lastRequest < MIN_REQUEST_INTERVAL) {
      return { 
        allowed: false, 
        reason: `Please wait ${Math.ceil((MIN_REQUEST_INTERVAL - (now - data.lastRequest)) / 1000)} seconds before submitting again.` 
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
        reason: `Maximum registration attempts exceeded. Please wait 1 hour before trying again.` 
      }
    }

    return { allowed: true }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const rateLimitCheck = canMakeRequest()
    if (!rateLimitCheck.allowed) {
      toast.error("Rate limit exceeded ⏰", {
        description: rateLimitCheck.reason,
        style: {
          background: "#000000",
          color: "#ffffff",
          border: "1px solid #fbbf24",
        },
      })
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

      const response = await fetch("/api/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      })

      const responseData = (await response.json()) as LoginResponse

      if (response.ok && responseData.success && responseData.data) {
        toast.success("Account created successfully! 🎉", {
          description: `Welcome ${responseData.data.username}! You can now log in with your credentials.`,
          action: {
            label: "Go to Login",
            onClick: () => router.push("/login"),
          },
          style: {
            background: "#000000",
            color: "#ffffff",
            border: "1px solid #fbbf24",
            fontFamily: "'Formula Condensed', sans-serif",
          },
        })

        setUsername("")
        setEmail("")
        setPassword("")
        
        router.push("/login")
      } else {
        toast.error("Registration failed ❌", {
          description: responseData.message ?? "Please check your information and try again.",
          style: {
            background: "#000000",
            color: "#ffffff",
            border: "1px solid #fbbf24",
          },
        })
      }
    } catch (error) {
      console.error("Register error:", error)
      toast.error("Connection error 🔌", {
        description: "Unable to connect to the server. Please try again.",
        style: {
          background: "#000000",
          color: "#ffffff",
          border: "1px solid #fbbf24",
        },
      })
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
      <form onSubmit={handleRegister} className="space-y-6 w-full">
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
          <label className="block text-white text-xl font-bold mb-2">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ fontFamily: "'Formula Condensed', sans-serif" }}
            className="shadow appearance-none border-b border-r text-xl border-yellow-300 rounded w-full bg-black py-5 md:py-3 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Enter your username"
            required
            disabled={isFormDisabled}
          />
        </div>

        <div className="mb-4">
          <label className="block text-white text-xl font-bold mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ fontFamily: "'Formula Condensed', sans-serif" }}
            className="shadow appearance-none border-b border-r text-xl border-yellow-300 rounded w-full bg-black py-5 md:py-3 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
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
            className="shadow appearance-none border-b border-r md:py-3 text-xl border-yellow-300 rounded w-full bg-black py-5 px-3 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Enter your password"
            required
            disabled={isFormDisabled}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[67px] transform -translate-y-1/2 text-yellow-300"
            disabled={isFormDisabled}
          >
            {showPassword ? <EyeSlashIcon className="h-8 w-8" /> : <EyeIcon className="h-8 w-8" />}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-green-500 text-black font-bold py-2 px-8 md:px-6 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isFormDisabled}
          >
            {loading ? (
              <>
                <span className="text-[24px]">Signing Up...</span>
              </>
            ) : (
              <span className="text-[24px]">
                {blockCountdown > 0 
                  ? `BLOCKED (${formatTime(blockCountdown)})` 
                  : countdown > 0 
                    ? `WAIT (${countdown}s)` 
                    : "REGISTER"
                }
              </span>
            )}
          </button>
        </div>
      </form>

      <div className="mt-6 pt-3 md:mt-[20px] flex justify-between border-t border-light-800 text-light-800 font-bold">
        <div className="text-[17px] md:text-[20px]">
          <span>Already have an account?</span>
        </div>
        <Link href="/login" className="hover:underline text-[17px] md:text-[20px]">
          <span>BACK TO LOGIN</span>
        </Link>
      </div>
    </div>
  )
}