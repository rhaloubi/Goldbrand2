"use client"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"
import { getAuthToken } from "~/lib/auth-utils"
import { useRouter } from 'next/navigation'
import { toast } from "sonner"

const WishlistButton = () => {
  const [count, setCount] = useState(0)
  const router = useRouter()

  const fetchWishlistCount = async () => {
    try {
      const token = getAuthToken()
      if (!token) {
        toast.error("Authentication required", {
          description: "Please login to access your wishlist"
        })
        router.push('/login')
        return
      }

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

  const handleClick = (e: React.MouseEvent) => {
    const token = getAuthToken()
    if (!token) {
      e.preventDefault()
      toast.error("Authentication required", {
        description: "Please login to access your wishlist"
      })
      router.push('/login')
      return
    }
    router.push('/wishlist')
  }

  return (
    <button className="link-click relative" onClick={handleClick}>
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