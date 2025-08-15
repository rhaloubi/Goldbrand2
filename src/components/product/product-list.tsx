"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { gsap } from "gsap"
import { toast } from "sonner"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import { Card, CardContent } from "~/components/ui/card"
import { Skeleton } from "~/components/ui/skeleton"
import { Heart, ShoppingCart, AlertCircle, RefreshCw } from "lucide-react"
import { getAuthToken } from "~/lib/auth-utils"

interface Product {
  id: number
  name: string
  price: number
  images: { image_url: string }[]
  sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
  gender: string
  sku: string
  details: string
  created_at: string
}

interface ProductPageProps {
  initialProduct: Product | null
  initialError: string | null
  productId: string
}

const ProductPageSkeleton = () => (
  <main className="main bg-black text-white min-h-screen" id="main">
    <div className="main-wrap" id="main-wrap">
      <div className="flex flex-col md:flex-row justify-center items-start p-5 pt-20">
        {/* Sidebar Thumbnails Skeleton */}
        <div className="flex md:flex-col flex-row items-center sm:space-y-4 md:mr-4 md:w-[70px] md:pr-2 mb-4 md:mb-0 w-[150px] space-x-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="w-16 h-16 bg-gray-700" />
          ))}
        </div>
        <div className="flex flex-col md:flex-row flex-grow space-x-0 md:space-x-8">
          {/* Main Image Skeleton */}
          <div className="flex-1 flex justify-center items-center relative w-full md:w-auto mb-4 md:mb-0">
            <Skeleton className="w-full h-[50vh] md:h-[580px] bg-gray-700" />
          </div>
          {/* Product Details Skeleton */}
          <div className="flex-1 pl-0 md:pl-8 space-y-4">
            <Skeleton className="h-12 w-3/4 bg-gray-700" />
            <Skeleton className="h-8 w-1/3 bg-gray-700" />
            {/* Size Selection Skeleton */}
            <div className="flex flex-wrap space-x-2 space-y-2">
              {Array.from({ length: 8 }).map((_, idx) => (
                <Skeleton key={idx} className="w-12 h-10 bg-gray-700" />
              ))}
            </div>
            {/* Buttons Skeleton */}
            <div className="flex space-x-4">
              <Skeleton className="h-12 flex-1 bg-gray-700" />
              <Skeleton className="h-12 w-16 bg-gray-700" />
            </div>
            {/* Accordions Skeleton */}
            <div className="space-y-4 mt-8">
              {Array.from({ length: 3 }).map((_, idx) => (
                <Skeleton key={idx} className="h-12 w-full bg-gray-700" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
)

const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <main className="main bg-black text-white min-h-screen flex items-center justify-center">
    <Card className="bg-gray-900 border-gray-700 p-8 text-center">
      <CardContent className="space-y-4">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
        <h2 className="text-2xl font-bold text-white">Product Not Found</h2>
        <p className="text-gray-400">The product you're looking for doesn't exist or has been removed.</p>
        <Button
          onClick={onRetry}
          variant="outline"
          className="text-white border-white hover:bg-gray-800 bg-transparent"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </CardContent>
    </Card>
  </main>
)

const Accordion = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-t py-4 cursor-pointer">
      <h3
        className="font-semibold text-lg text-gray-200 flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span style={{ color: "white" }}>{isOpen ? "-" : "+"}</span>
      </h3>
      {isOpen && <p className="mt-2 text-gray-200">{children}</p>}
    </div>
  )
}

export default function ProductPage({ initialProduct, initialError, productId }: ProductPageProps) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(initialProduct)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const [loading, setLoading] = useState(!initialProduct && !initialError)
  const [error, setError] = useState<string | null>(initialError)
  const [currentImageLoaded, setCurrentImageLoaded] = useState(false)
  const timerLineRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const allAlphaSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"]
  const availableSizes = product ? product.sizes.map((s) => s.size) : []
  const firstSizeType = product?.sizes[0]?.size_type

  const allSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"]

  const fetchProduct = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`/api/products/${productId}`)
      const data = await response.json()

      if (data.success) {
        setProduct(data.data)
      } else {
        throw new Error("Failed to fetch product")
      }
    } catch (error) {
      console.error("Error fetching product:", error)
      setError("Failed to load product details")
      toast.error("Failed to load product details")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!initialProduct && !initialError) {
      fetchProduct()
    }
  }, [productId, initialProduct, initialError])



  // Handle image rotation
  useEffect(() => {
    if (product && product.images.length > 1) {
      intervalRef.current = setInterval(() => {
        updateImageIndex()
        // Reset and animate the timer line
        if (timerLineRef.current) {
          gsap.fromTo(
            timerLineRef.current,
            { width: "0%" },
            { width: "100%", duration: 11, ease: "linear", backgroundColor: "#FFC100" },
          )
        }
      }, 11000)

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
      }
    }
  }, [product])

  // Update image index for rotation
  const updateImageIndex = () => {
    if (imageRef.current && product) {
      setCurrentImageLoaded(false)
      gsap.to(imageRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.5,
        onComplete: () => {
          setSelectedImageIndex((prevIndex) => (prevIndex + 1) % product.images.length)
          if (imageRef.current) {
            gsap.fromTo(
              imageRef.current,
              { opacity: 0, scale: 1.05 },
              {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                onComplete: () => setCurrentImageLoaded(true),
              },
            )
          }
        },
      })
    }
  }

  // Handle manual image selection
  const handleImageSelect = (index: number) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    setCurrentImageLoaded(false)
    setSelectedImageIndex(index)
  }

  // Handle adding product to cart
  const handleAddToCart = () => {
    if (!product) {
      toast.error("Product not found")
      return
    }

    if (!selectedSize) {
      toast.error("Please select a size before adding to cart")
      return
    }

    const cartItems = JSON.parse(sessionStorage.getItem("cartItems") ?? "[]")

    // Check if the same product with the same size already exists in cart
    const existingItemIndex = cartItems.findIndex((item: any) => item.id === product.id && item.size === selectedSize)

    if (existingItemIndex !== -1) {
      toast.error(`${product.name} (${selectedSize}) is already in your cart`)
      return
    }

    const newCartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      image: product.images[selectedImageIndex]?.image_url,
      quantity: 1,
    }

    const updatedCartItems = [...cartItems, newCartItem]
    sessionStorage.setItem("cartItems", JSON.stringify(updatedCartItems))
    sessionStorage.setItem("cartTimestamp", Date.now().toString())

    toast.success(`${product.name} (${selectedSize}) has been added to your cart`)

    // Trigger a custom event to update cart count
    window.dispatchEvent(new Event("cartUpdated"))
  }

  // Handle adding product to wishlist
  const handleAddToWishlist = async () => {
    if (!product) {
      toast.error("Product not found")
      return
    }

    try {
      // First verify if user is authenticated
      const verifyResponse = await fetch('/api/user/verify', {
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`
        }
      })

      if (!verifyResponse.ok) {
        toast.error("Please login to add items to wishlist")
        router.push("/login")
        return
      }

      // If user is authenticated, proceed to add to wishlist
      const response = await fetch(`/api/wishlist/${product.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${getAuthToken()}`
        }
      })

      const data = await response.json()

      if (response.ok) {
        toast.success(`${product.name} has been added to your wishlist`)
        // Dispatch event to update wishlist count
        window.dispatchEvent(new Event("wishlistUpdated"))
      } else {
        toast.error(data.message || "Failed to add item to wishlist")
      }

    } catch (error) {
      console.error("Error adding to wishlist:", error)
      toast.error("Failed to add item to wishlist")
    }
  }

  if (loading) return <ProductPageSkeleton />
  if (error || !product) return <ErrorState onRetry={fetchProduct} />

  return (
    <main className="main bg-black text-white min-h-screen" id="main">
      <div className="main-wrap" id="main-wrap">
        <div className="flex flex-col md:flex-row justify-center items-start p-5 pt-20">
          {/* Sidebar Thumbnails */}
          <div className="flex md:flex-col flex-row items-center sm:space-y-4 md:mr-4 md:w-[70px] md:pr-2 mb-4 md:mb-0 w-[150px] space-x-3">
            {product.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => handleImageSelect(idx)}
                className="cursor-pointer relative"
                style={{
                  border: `2px solid ${selectedImageIndex === idx ? "#FFC100" : "transparent"}`,
                  borderRadius: "4px",
                  padding: "2px",
                }}
              >
                <Image
                  src={img.image_url || "/placeholder.svg"}
                  width={100}
                  height={100}
                  alt={`Thumbnail ${idx + 1}`}
                  className={`w-full cursor-pointer border-2 ${
                    selectedImageIndex === idx ? "border-gray-800" : "border-gray-300"
                  } hover:border-gray-800`}
                  style={{
                    filter: selectedImageIndex === idx ? "blur(0px)" : "blur(2px)",
                    transition: "filter 0.3s ease",
                    aspectRatio: "1 / 1",
                    objectFit: "cover",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Main Product Image and Details */}
          <div className="flex flex-col md:flex-row flex-grow space-x-0 md:space-x-8">
            {/* Main Product Image */}
            <div className="flex-1 flex justify-center items-center relative w-full md:w-auto mb-4 md:mb-0">
              <div className="relative w-full h-[50vh] md:h-[580px]">
                {!currentImageLoaded && <Skeleton className="absolute inset-0 bg-gray-700 rounded" />}
                <Image
                  ref={imageRef}
                  fill
                  src={product.images[selectedImageIndex]?.image_url || "/placeholder.svg"}
                  alt="Main Product"
                  className={`object-cover border-4 border-gray-800 rounded transition-opacity duration-500 ${
                    currentImageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  onLoad={() => setCurrentImageLoaded(true)}
                />
              </div>
              <div
                ref={timerLineRef}
                className="absolute bottom-0 left-0 h-1 w-full"
                style={{ backgroundColor: "#FFC100" }}
              />
            </div>

            {/* Product Details and Purchase Options */}
            <div className="flex-1 pl-0 md:pl-8">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-200">
                {product.name} <span className="font-black">[</span> {product.gender.toUpperCase() || "U"}{" "}
                <span className="font-black">]</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-gray-200 mb-6">DH {product.price}</h2>

              {/* Size Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-200">Select Size:</h3>
                <div className="flex flex-wrap gap-2">
                  {firstSizeType === "ALPHA" ? (
                    allAlphaSizes.map((size) => (
                      <label key={size} className="cursor-pointer">
                        <input
                          type="radio"
                          name="size"
                          value={size}
                          onChange={() => setSelectedSize(size)}
                          checked={selectedSize === size}
                          className="hidden"
                          disabled={!availableSizes.includes(size)}
                        />
                        <Badge
                          variant={selectedSize === size && availableSizes.includes(size) ? "default" : "secondary"}
                          className={`cursor-pointer py-2 px-4 text-white font-bold border rounded-full transition duration-200 ${
                            selectedSize === size && availableSizes.includes(size)
                              ? "bg-yellow-500 border-yellow-500 hover:bg-yellow-400"
                              : availableSizes.includes(size)
                                ? "bg-gray-700 border-gray-600 hover:bg-yellow-400"
                                : "bg-red-500 border-red-500 cursor-not-allowed opacity-50"
                          }`}
                        >
                          {size}
                        </Badge>
                      </label>
                    ))
                  ) : (
                    availableSizes.map((size) => (
                      <label key={size} className="cursor-pointer">
                        <input
                          type="radio"
                          name="size"
                          value={size}
                          onChange={() => setSelectedSize(size)}
                          checked={selectedSize === size}
                          className="hidden"
                        />
                        <Badge
                          variant={selectedSize === size ? "default" : "secondary"}
                          className={`cursor-pointer py-2 px-4 text-white font-bold border rounded-full transition duration-200 ${
                            selectedSize === size
                              ? "bg-yellow-500 border-yellow-500 hover:bg-yellow-400"
                              : "bg-gray-700 border-gray-600 hover:bg-yellow-400"
                          }`}
                        >
                          {size}
                        </Badge>
                      </label>
                    ))
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-yellow-500 text-gray-800 font-bold py-3 px-6 rounded-full hover:bg-yellow-600 transition duration-300 text-lg"
                  size="lg"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  <span className="text-[25px] md:text-[25px]">ADD TO CART</span>
                </Button>
                <Button
                  onClick={handleAddToWishlist}
                  variant="secondary"
                  className="bg-gray-700 text-gray-200 font-bold py-3 px-6 rounded-full hover:bg-gray-800 transition duration-300"
                  size="lg"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              <p className="mt-4 text-gray-500">Product SKU: {product.id}</p>

              {/* Product Information Accordions */}
              <div className="mt-8 text-gray-200">
                <Accordion title="DETAILS">{product.details}</Accordion>
                <Accordion title="SHIPPING / RETURNS">
                  We offer free shipping on orders over DH 500. Returns are accepted within 30 days of purchase.
                </Accordion>
                <Accordion title="BUY NOW, PAY LATER">
                  Pay with 4 interest-free payments. Interest Free payment options available.
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
