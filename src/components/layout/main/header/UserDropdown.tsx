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
import { User, LogOut, UserPlus, LogIn } from "lucide-react"
import {verifyAuth} from "~/lib/auth-utils"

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

    const checkAuthStatus = async () => {
      try {
        const isAuthenticated = await verifyAuth()
        setIsLoggedIn(isAuthenticated)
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
      <button 
                                    className="link-click flex items-center cursor-pointer"
                                >
                                    <div  className="link-click relative group">
                                    <div className="link-content">
                                        <div className="link-text flex items-center">
                                        <span>
                                            <svg
                                            width="25px"
                                            height="25px"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            >
                                            <circle cx="12" cy="6" r="4" stroke="#FCFFE0" strokeWidth="1.5" />
                                            <path
                                                d="M15 20.6151C14.0907 20.8619 13.0736 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13C15.866 13 19 14.7909 19 17C19 17.3453 18.9234 17.6804 18.7795 18"
                                                stroke="#FCFFE0"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                            </svg>
                                        </span>
                                        <span className="duplicate">
                                            <svg
                                            width="25px"
                                            height="25px"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            >
                                            <circle cx="12" cy="6" r="4" stroke="#FCFFE0" strokeWidth="1.5" />
                                            <path
                                                d="M15 20.6151C14.0907 20.8619 13.0736 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13C15.866 13 19 14.7909 19 17C19 17.3453 18.9234 17.6804 18.7795 18"
                                                stroke="#FCFFE0"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                            </svg>
                                        </span>
                                        </div>
                                    </div>

                                   
                                </div> 
         </button>
    )
  }

  // On mobile, just navigate to login
  if (isMobile) {
    return (
      <button 
        onClick={isLoggedIn ? handleLogout : handleMobileClick}
      >
        {isLoggedIn ? (
          <LogOut className="h-full w-full" style={{ color: "#FCFFE0" }} />
        ) : (
          <User className="h-full w-full" style={{ color: "#FCFFE0" }} />
        )}
      </button>
    )
  }

  // Desktop dropdown
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button 
                                    className="link-click flex items-center cursor-pointer"
                                >
                                    <div  className="link-click relative group">
                                    <div className="link-content">
                                        <div className="link-text flex items-center">
                                        <span>
                                            <svg
                                            width="25px"
                                            height="25px"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            >
                                            <circle cx="12" cy="6" r="4" stroke="#FCFFE0" strokeWidth="1.5" />
                                            <path
                                                d="M15 20.6151C14.0907 20.8619 13.0736 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13C15.866 13 19 14.7909 19 17C19 17.3453 18.9234 17.6804 18.7795 18"
                                                stroke="#FCFFE0"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                            </svg>
                                        </span>
                                        <span className="duplicate">
                                            <svg
                                            width="25px"
                                            height="25px"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            >
                                            <circle cx="12" cy="6" r="4" stroke="#FCFFE0" strokeWidth="1.5" />
                                            <path
                                                d="M15 20.6151C14.0907 20.8619 13.0736 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13C15.866 13 19 14.7909 19 17C19 17.3453 18.9234 17.6804 18.7795 18"
                                                stroke="#FCFFE0"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                            </svg>
                                        </span>
                                        </div>
                                    </div>

                                   
                                </div> 
         </button>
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
              <Link href="/register" className="flex items-center">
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
