"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Cookies from "js-cookie"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu"
import { Button } from "~/components/ui/button"
import { User, LogOut, UserPlus, LogIn } from "lucide-react"

const UserDropdown = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()

  // Handle client-side mounting
  useEffect(() => {
    setIsClient(true)
    setIsMobile(window.innerWidth <= 768)
  }, [])

  // Handle window resize
  useEffect(() => {
    if (!isClient) return

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [isClient])

  // Check authentication status
  useEffect(() => {
    if (!isClient) return

    const checkAuthStatus = () => {
      try {
        const token = Cookies.get('authToken')
        setIsLoggedIn(!!token)
      } catch (error) {
        console.error("Error checking auth status:", error)
        setIsLoggedIn(false)
      }
    }

    checkAuthStatus()

    // Listen for auth status changes
    const handleAuthChange = () => checkAuthStatus()
    window.addEventListener("authStatusChanged", handleAuthChange)

    return () => window.removeEventListener("authStatusChanged", handleAuthChange)
  }, [isClient])

  const handleLogout = () => {
    try {
      // Remove cookies
      Cookies.remove('authToken', { path: '/' })


      // Remove session storage items
      sessionStorage.removeItem("cartItems")
      sessionStorage.removeItem("cartTimestamp")

      setIsLoggedIn(false)

      // Dispatch events to notify other components
     // window.dispatchEvent(new Event("authStatusChanged"))
      //window.dispatchEvent(new Event("cartUpdated"))

      // Navigate to home page
      router.push("/login")
    } catch (error) {
      console.error("Error during logout:", error)
    }
  }

  const handleMobileClick = () => {
    if (isMobile) {
      router.push("/login")
    }
  }

  // Don't render until client-side to prevent hydration issues
  if (!isClient) {
    return (
      <Button variant="ghost" size="sm" className=" hover:gray-900 ">
        <User className="h-full w-full" style={{ color: "#FCFFE0" }} />
      </Button>
    )
  }

  // On mobile, just navigate to login
  if (isMobile) {
    return (
      <Button variant="ghost" size="sm"  onClick={handleMobileClick}>
        <User className="h-full w-full" style={{ color: "#FCFFE0" }} />
      </Button>
    )
  }

  // Desktop dropdown
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className=" hover:gray-800">
          <User className="h-5 w-5" style={{ color: "#FCFFE0" }} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {isLoggedIn ? (
          <>
            <DropdownMenuItem asChild>
              <Link href="/profile" className="flex hover:grey-300 items-center">
                <User className="mr-2 h-4 w-4" />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="flex items-center">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem asChild>
              <Link href="/signup" className="flex items-center">
                <UserPlus className="mr-2 h-4 w-4" />
                Join Us
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/login" className="flex items-center">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserDropdown
