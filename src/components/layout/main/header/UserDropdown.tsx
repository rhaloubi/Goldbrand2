"use client"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import gsap from "gsap"

const UserDropdown = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const dropdownRef = useRef(null)
  const router = useRouter()

  useEffect(() => {
    setIsMobile(typeof window !== "undefined" && window.innerWidth <= 768)

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const token = sessionStorage.getItem("authToken")
    setIsLoggedIn(!!token)
  }, [])

  useEffect(() => {
    gsap.to(dropdownRef.current, {
      opacity: isOpen ? 1 : 0,
      y: isOpen ? 0 : -10,
      duration: 0.3,
      pointerEvents: isOpen ? "auto" : "none",
    })
  }, [isOpen])

  const handleClick = () => {
    if (isMobile) {
      router.push("/login")
    } else {
      setIsOpen((prev) => !prev)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem("authToken")
    setIsLoggedIn(false)
    setIsOpen(false)
    window.location.reload()
  }

  return (
    <div className="relative">
      <div onClick={handleClick} className="link-click flex items-center cursor-pointer">
        <div className="link-click relative group">
          <div className="link-content">
            <div className="link-text flex items-center">
              <span>
                <svg width="25px" height="25px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                <svg width="25px" height="25px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
      </div>

      {/* Dropdown Menu */}
      <div
        ref={dropdownRef}
        className="fixed top-11 right-0 mt-2 w-48 bg-white text-black border border-gray-200 rounded-md shadow-lg hidden md:flex"
        style={{
          opacity: 0,
          transform: "translateY(-100vh)",
          zIndex: 9999,
          transition: "transform 0.3s ease, opacity 0.3s ease",
          pointerEvents: "none",
        }}
      >
        <ul className="py-2 w-full">
          {isLoggedIn ? (
            <>
              <li>
                <Link href="/profile" className="block px-4 py-2 hover:bg-gray-100">
                  Profile
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/signup" className="block px-4 py-2 hover:bg-gray-100">
                  Join Us
                </Link>
              </li>
              <li>
                <Link href="/login" className="block px-4 py-2 hover:bg-gray-100">
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  )
}

export default UserDropdown
