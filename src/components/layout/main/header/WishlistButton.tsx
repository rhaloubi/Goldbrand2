"use client"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"
import { getAuthToken } from "~/lib/auth-utils"

const WishlistButton = () => {
  const [count, setCount] = useState(0)

  const fetchWishlistCount = async () => {
    try {
      const token = getAuthToken()
      if (!token) return

      const response = await fetch('/api/wishlist/count', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setCount(data.data.count)
      }
    } catch (error) {
      console.error('Error fetching wishlist count:', error)
    }
  }

  useEffect(() => {
    fetchWishlistCount()

    // Listen for wishlist updates
    window.addEventListener('wishlistUpdated', fetchWishlistCount)
    return () => window.removeEventListener('wishlistUpdated', fetchWishlistCount)
  }, [])

  return (
    <button className="link-click relative">
      <div className="link-content">
        <Heart className="h-6 w-6" style={{ color: "#FCFFE0" }} />
        {count > 0 && (
          <div className="absolute top-0 right-0 bg-red-700 text-white text-sm rounded-full h-4 w-4 flex items-center justify-center font-thin">
            {count}
          </div>
        )}
      </div>
    </button>
  )
}

export default WishlistButton