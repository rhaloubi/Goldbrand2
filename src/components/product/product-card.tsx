"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Product } from "~/types/product"
import { ProductImageTransition } from "./product-image-transition"
import { Card } from "../ui/card"

interface ProductCardProps {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()

  const handleProductClick = () => {
    router.push(`/products/${product.id}`)
  }

  const alphaSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"]
  const availableSizes = Array.isArray(product.sizes) ? product.sizes : []
  const isNumeric = availableSizes.length > 0 && availableSizes.every((size) => !isNaN(Number.parseInt(size)))

  const renderSizes = () => {
    if (isNumeric) {
      // For numeric, show available sizes sorted
      const sortedNumeric = [...availableSizes].sort((a, b) => Number.parseInt(a) - Number.parseInt(b))
      return (
        <div className="text-white text-lg md:text-xl flex flex-wrap justify-center gap-2">
          {sortedNumeric.map((size, index) => (
            <span key={index} className="text-white">
              {size}
            </span>
          ))}
        </div>
      )
    } else {
      // For alpha, show all with availability
      return (
        <div className="text-white text-lg md:text-xl flex flex-wrap justify-center gap-2">
          {alphaSizes.map((size) => (
            <span
              key={size}
              style={{
                color: availableSizes.includes(size) ? "white" : "#B43F3F",
              }}
            >
              {size}
            </span>
          ))}
        </div>
      )
    }
  }

  return (
    <Card
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleProductClick}
      className="border border-gray-200 p-5 bg-black hover:bg-black rounded-[0px] transition duration-300 cursor-pointer"
    >
      <ProductImageTransition
        image1={product.images?.[0]?.image_url || ""}
        image2={product.images?.[1]?.image_url || ""}
        logo={product.logo}
        isHovered={isHovered}
      />

      {/* Fixed Height Content Container to Prevent Layout Shift */}
      <div className="h-[100px] flex flex-col justify-start mt-4 relative">
        {/* Product Info - Always Present but Hidden on Hover */}
        <div
          className={`transition-all duration-300 ease-in-out text-center ${
            isHovered ? "opacity-0 transform -translate-y-2" : "opacity-100 transform translate-y-0"
          }`}
        >
          <h2 className="font-bold mb-2 text-gray-200 text-lg md:text-[33px] line-clamp-2" >
            {product.name}
          </h2>
          <h2 className="text-lg font-semibold text-gray-200">{`DH ${product.price}`}</h2>
        </div>

        {/* Sizes - Shown on Hover */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${
            isHovered ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-2"
          }`}
        >
          {renderSizes()}
        </div>
      </div>
    </Card>
  )
}
