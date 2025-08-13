'use client'

import { useState } from 'react'
import Image from 'next/image'
import { toast } from 'sonner'
import { Card } from '~/components/ui/card'
import { Skeleton } from '~/components/ui/skeleton'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '~/components/ui/dialog'
import { Button } from '~/components/ui/button'
import { TrashIcon } from 'lucide-react'

interface WishlistCardProps {
  item: {
    id: string
    product: {
      id: number
      name: string
      price: number
      sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
      images: { image_url: string }[]
    }
  }
  onDelete: (id: string) => void
}

export default function WishlistCard({ item, onDelete }: WishlistCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [selectedSize, setSelectedSize] = useState('')
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const allAlphaSizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"]
  const availableSizes = item.product.sizes.map((s) => s.size)
  const firstSizeType = item.product.sizes[0]?.size_type

  const renderSizes = () => {
    if (firstSizeType === "ALPHA") {
      return allAlphaSizes.map((size) => (
        <label
          key={size}
          className={`
            text-white font-bold py-1 px-3 border rounded-full cursor-pointer transition-colors
            ${selectedSize === size && availableSizes.includes(size)
              ? 'bg-yellow-500 border-yellow-500 text-black'
              : 'bg-gray-700 border-gray-600'}
            ${availableSizes.includes(size)
              ? 'hover:bg-yellow-400'
              : 'opacity-50 cursor-not-allowed'}
          `}
        >
          <input
            type="radio"
            name={`size-${item.product.id}`}
            value={size}
            disabled={!availableSizes.includes(size)}
            checked={selectedSize === size}
            onChange={() => setSelectedSize(size)}
            className="hidden"
          />
          {size}
        </label>
      ))
    } else {
      return availableSizes.map((size) => (
        <label
          key={size}
          className={`
            text-white font-bold py-1 px-3 border rounded-full cursor-pointer transition-colors
            ${selectedSize === size ? 'bg-yellow-500 border-yellow-500 text-black' : 'bg-gray-700 border-gray-600'}
            hover:bg-yellow-400
          `}
        >
          <input
            type="radio"
            name={`size-${item.product.id}`}
            value={size}
            checked={selectedSize === size}
            onChange={() => setSelectedSize(size)}
            className="hidden"
          />
          {size}
        </label>
      ))
    }
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size before adding to the cart')
      return
    }

    const cartItems = JSON.parse(sessionStorage.getItem('cartItems') ?? '[]')

    // Check if the same product with the same size already exists in cart
    const existingItemIndex = cartItems.findIndex(
      (cartItem: any) => cartItem.id === item.product.id && cartItem.size === selectedSize
    )

    if (existingItemIndex !== -1) {
      toast.error(`${item.product.name} (${selectedSize}) is already in your cart`)
      return
    }

    const newCartItem = {
      id: item.product.id,
      name: item.product.name,
      price: item.product.price,
      size: selectedSize,
      image: item.product.images[0]?.image_url,
      quantity: 1,
    }

    const updatedCartItems = [...cartItems, newCartItem]
    sessionStorage.setItem('cartItems', JSON.stringify(updatedCartItems))
    sessionStorage.setItem('cartTimestamp', Date.now().toString())

    toast.success(`${item.product.name} (${selectedSize}) has been added to your cart`)

    // Trigger a custom event to update cart count
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const handleDeleteClick = () => {
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    onDelete(item.id)
    setShowDeleteDialog(false)
  }

  return (
    <>
      <Card
        className="group relative overflow-hidden bg-black rounded-[0px] border-gray-200 hover:border-gray-200 transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="aspect-square relative bg-gray-900">
          {!imageLoaded && <Skeleton className="absolute inset-0 bg-gray-800" />}
          
          {item.product.images[0]?.image_url ? (
            <Image
              src={isHovered && item.product.images[1]?.image_url 
                ? item.product.images[1].image_url 
                : item.product.images[0].image_url
              }
              alt={item.product.name}
              fill
              className={`object-cover transition-all duration-500 ease-in-out ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              onLoad={() => setImageLoaded(true)}
              priority={false}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800 text-gray-400">
              No image
            </div>
          )}
          
          <button
            onClick={handleDeleteClick}
            className="absolute top-2 right-2 p-2 border border-yellow-500 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors z-10 opacity-0 group-hover:opacity-100"
            aria-label="Remove from wishlist"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          <div className={`transition-all duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
            <h2 className="text-xl sm:text-2xl font-bold text-white truncate">{item.product.name}</h2>
            <p className="text-lg sm:text-xl font-semibold text-yellow-500">{item.product.price} DH</p>
          </div>

         <div
  className={`absolute inset-x-4 bottom-4 transition-all duration-300 ${
    isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
  }`}
>
  <div className="space-y-4">
    <div className="flex flex-wrap gap-2 justify-center">
      {renderSizes()}
    </div>

    <div className="flex justify-center">
      <Button
        onClick={handleAddToCart}
        className="w-full bg-yellow-500 text-gray-800 font-bold py-3 px-6 rounded-full hover:bg-yellow-600 transition duration-300 text-lg"
        size="lg"
        disabled={!selectedSize}
      >
        <TrashIcon className="mr-2 h-5 w-5" />
        <span className="text-[25px] md:text-[25px]">ADD TO CART</span>
      </Button>
    </div>
  </div>
</div>
        </div>
      </Card>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog} >
        <DialogContent className="bg-black text-white">
          <DialogHeader>
            <DialogTitle className="text-white">Remove from Wishlist</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove this item from your wishlist?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button className="bg-white text-black hover:bg-gray-300" variant="outline" onClick={() => setShowDeleteDialog(false)}>
              <span>Cancel</span>
            </Button>
            <Button className="bg-red-500 text-white hover:bg-red-600" variant="destructive" onClick={confirmDelete}>
              <span>Remove</span>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}