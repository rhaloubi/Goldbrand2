'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { getAuthToken } from '~/lib/auth-utils'
import WishlistCard from './WishlistCard'
import { WishlistSkeleton } from './WishlistSkeleton'

interface WishlistItem {
  id: string
  product: {
    id: number
    name: string
    price: number
    sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
    images: { image_url: string }[]
  }
}

export default function WishlistClient() {
  const router = useRouter()
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchWishlistItems = async () => {
      try {
        const token = getAuthToken()
        if (!token) {
          router.push('/login')
          return
        }

        const response = await fetch('/api/wishlist', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })

        if (response.ok) {
          const data = await response.json()
          setWishlistItems(data.data)
        } else {
          throw new Error('Failed to fetch wishlist items')
        }
      } catch (error) {
        console.error('Error fetching wishlist items:', error)
        setError('Failed to fetch wishlist items. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchWishlistItems()
  }, [])

  const handleDelete = async (wishlistId: string) => {
    const token = getAuthToken()
    if (!token) return

    try {
      const response = await fetch(`/api/wishlist/remove/${wishlistId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        }
      })

      if (response.ok) {
        setWishlistItems(prevItems => prevItems.filter(item => item.id !== wishlistId))
        toast.success('Item removed from wishlist')
        window.dispatchEvent(new Event('wishlistUpdated'))
      } else {
        toast.error('Failed to remove item from wishlist')
      }
    } catch (error) {
      console.error('Error removing item from wishlist:', error)
      toast.error('Failed to remove item from wishlist')
    }
  }

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:pt-18">
      <section className="space-y-8">
        <h1 className="text-4xl sm:text-5xl  mb-4 lg:text-6xl font-bold text-center text-white tracking-tight">
          MY WISHLIST
        </h1>
        {error && (
          <p className="text-red-500 text-center text-lg">{error}</p>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <WishlistSkeleton key={index} />
            ))
          ) : wishlistItems.length > 0 ? (
            wishlistItems.map(item => (
              <WishlistCard
                key={item.id}
                item={item}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <p className="text-white text-center col-span-full text-xl py-12">
              No items in your wishlist.
            </p>
          )}
        </div>

        {!loading && wishlistItems.length > 0 && (
          <div className="text-center text-white mt-12">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Total Price: DH {wishlistItems.reduce((total, item) => total + item.product.price, 0).toFixed(2)}
            </h2>
          </div>
        )}
      </section>
    </main>
  )
}