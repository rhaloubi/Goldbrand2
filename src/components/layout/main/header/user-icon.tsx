"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface UserIconProps {
  isLoggedIn: boolean
  isMobile: boolean
}

const UserIcon: React.FC<UserIconProps> = ({ isLoggedIn, isMobile }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const router = useRouter()

  const handleClick = () => {
    if (isMobile) {
      router.push("/login")
    } else {
      setIsDropdownOpen((prev) => !prev)
    }
  }

  return (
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
  )
}

export default UserIcon
