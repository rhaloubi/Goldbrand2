"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { Draggable } from "gsap/Draggable"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Card } from "~/components/ui/card"
import { Skeleton } from "~/components/ui/skeleton"
import { Button } from "~/components/ui/button"
import AnimatedText from "../animation/textbottom"

gsap.registerPlugin(Draggable)

interface Product {
  id: number
  name: string
  price: number
  sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
  images: { image_url: string }[]
  category: string
  created_at: string
}

const TshirtsSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const draggableRef = useRef<Draggable[]>([])
  const router = useRouter()

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch("/api/products")
      const data = await res.json()

      if (data.success) {
        const filtered = data.data.filter((product: Product) => product.category === "T-Shirt")
        setProducts(filtered.slice(0, 8))
      } else {
        setError("Failed to load T-shirts")
      }
    } catch (error) {
      console.error("Failed to fetch products:", error)
      setError("Failed to load T-shirts")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  useEffect(() => {
    if (containerRef.current && products.length > 0) {
      // Clean up previous draggable instances
      draggableRef.current.forEach((d) => d.kill())
      draggableRef.current = []

      // Animate cards in
      gsap.fromTo(
        containerRef.current.children,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
        },
      )

      // Setup draggable
      const isMobile = window.innerWidth <= 768
      const draggableInstance = Draggable.create(containerRef.current, {
        type: "x",
        bounds: containerRef.current.parentElement as HTMLElement,
        inertia: true,
        edgeResistance: isMobile ? 0.8 : 0.65,
        dragResistance: isMobile ? 0.1 : 0.3,
        allowContextMenu: true,
        snap: isMobile
          ? {
              x: (value) => Math.round(value / 200) * 200,
            }
          : false,
      })

      draggableRef.current = draggableInstance
    }

    return () => {
      // Cleanup on unmount
      draggableRef.current.forEach((d) => d.kill())
    }
  }, [products])

  const handleViewAll = () => {
    localStorage.setItem("selectedCategory", "T-shirt")
    router.push("/AllProducts")
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[200px] text-white">
        <p>Error loading T-shirts. Please try again.</p>
      </div>
    )
  }

  return (
    <>
      <div className="row row-title sm:pl-3 z-20 pt-9 pb-1 md:pt-12 border-t-2 text-white justify-start">
        <div className="col pt-4 px-2 md:py-0 md:pt-6 md:pr-3 md:px-0">
          <h2 className="m">
            <AnimatedText text="T-SHIRTS:" />
          </h2>
        </div>
      </div>

      <div className="flex overflow-x-scroll min-h-[400px] md:min-h-[470px] border-b border-t border-white bg-black snap-x snap-mandatory">
        <div ref={containerRef} className="flex cursor-grab">
          {loading
            ? // Loading skeletons
              Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`tshirt-skeleton-${index}`}
                  className="border border-white bg-black p-2 md:p-3 min-w-[250px] md:min-w-[360px] flex-shrink-0 snap-start"
                >
                  <TshirtCardSkeleton />
                </div>
              ))
            : products.map((product) => (
                <div
                  key={product.id}
                  className="border border-white bg-black p-2 md:p-3 min-w-[250px] md:min-w-[360px] flex-shrink-0 relative snap-start"
                >
                  <ProductCard product={product} />
                </div>
              ))}

          {!loading && (
            <div className="border border-white p-4 md:p-6 min-w-[250px] min-h-[350px] md:min-w-[350px] md:min-h-[456px] flex-shrink-0 flex items-center justify-center snap-start">
              <Button
                onClick={handleViewAll}
                variant="ghost"
                className="text-white text-2xl font-bold hover:text-yellow-400 hover:bg-transparent"
              >
                View All
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const router = useRouter()

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => setIsHovered(false)
  const handleClick = () => router.push(`/products/${product.id}`)

  const allAlphaSizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"]
  const availableSizes = product.sizes.map((s) => s.size)
  const firstSizeType = product.sizes[0]?.size_type

  const renderSizes = () => {
    if (firstSizeType === "ALPHA") {
      return allAlphaSizes.map((size) => (
        <span
          key={size}
          className="mr-2 text-3xl md:text-3xl"
          style={{
            color: availableSizes.includes(size) ? "white" : "#B43F3F",
          }}
        >
          {size}
        </span>
      ))
    } else {
      return availableSizes.map((size) => (
        <span key={size} className="mr-2 text-white text-3xl md:text-3xl">
          {size}
        </span>
      ))
    }
  }

  return (
    <Card
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="relative cursor-pointer bg-transparent border-none p-0 hover:bg-transparent"
    >
      {/* Image Container */}
      <div className="w-[230px] h-[250px] md:h-[22rem] md:w-full relative bg-white flex justify-center items-center border-2 border-white overflow-hidden">
        {!imageLoaded && <Skeleton className="absolute inset-0 bg-gray-700" />}

        {product.images[0]?.image_url ? (
          <Image
            src={isHovered && product.images[1]?.image_url ? product.images[1].image_url : product.images[0].image_url}
            alt={product.name}
            fill
            className={`object-contain transition-all duration-500 ease-in-out ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 768px) 250px, 360px"
            onLoad={() => setImageLoaded(true)}
            priority={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">No image</div>
        )}
      </div>

      {/* Content Container - Fixed Height to Prevent Layout Shift */}
      <div className="h-[100px] md:h-[120px] flex flex-col justify-start ">
        <div
          className={`transition-all duration-300 ease-in-out ${
            isHovered ? "opacity-0 transform -translate-y-2" : "opacity-100 transform translate-y-0"
          }`}
        >
          {!isHovered && (
            <>
              <h2 className="font-bold  text-white text-2xl md:text-[36px] line-clamp-2">{product.name}</h2>
              <h2 className="text-lg font-semibold text-white md:text-[22px]"> {product.price} DH</h2>
            </>
          )}
        </div>

        <div
          className={`absolute transition-all duration-300 ease-in-out ${
            isHovered ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-2"
          }`}
        >
          {isHovered && (
            <div className="text-sm text-white pt-2">
              <div className="text-white text-lg md:text-xl">{renderSizes()}</div>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

const TshirtCardSkeleton: React.FC = () => {
  return (
    <div className="relative">
      {/* Image Skeleton */}
      <Skeleton className="w-[230px] h-[250px] md:h-[22rem] md:w-full bg-gray-700" />

      {/* Content Skeleton */}
      <div className="h-[100px] md:h-[120px] flex flex-col justify-start pt-4 space-y-2">
        <Skeleton className="h-6 md:h-8 w-3/4 bg-gray-600" />
        <Skeleton className="h-5 md:h-6 w-1/2 bg-gray-600" />
      </div>
    </div>
  )
}

export default TshirtsSection
