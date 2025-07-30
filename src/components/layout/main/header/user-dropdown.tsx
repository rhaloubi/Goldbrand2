"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import gsap from "gsap"
import { useAuth } from "~/hooks/use-auth"

interface UserDropdownProps {
  isLoggedIn: boolean
}

const UserDropdown: React.FC<UserDropdownProps> = ({ isLoggedIn }) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { logout } = useAuth()

  useEffect(() => {
    if (dropdownRef.current) {
      gsap.to(dropdownRef.current, {
        opacity: isOpen ? 1 : 0,
        y: isOpen ? 0 : -10,
        duration: 0.3,
        pointerEvents: isOpen ? "auto" : "none",
      })
    }
  }, [isOpen])

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  return (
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
              <Link href="/profile" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setIsOpen(false)}>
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
              <Link href="/signup" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setIsOpen(false)}>
                Join Us
              </Link>
            </li>
            <li>
              <Link href="/login" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setIsOpen(false)}>
                Login
              </Link>
            </li>
          </>
        )}
      </ul>
    </div>
  )
}

export default UserDropdown
