"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Product } from "~/types/product"
import { ProductImageTransition } from "./product-image-transition"

interface ProductCardProps {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()

  const handleProductClick = () => {
    router.push(`/product/${product.id}`)
  }

  const alphaSizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"]
  const availableSizes = Array.isArray(product.sizes) ? product.sizes : []

  const isNumeric = availableSizes.length > 0 && availableSizes.every(size => !isNaN(parseInt(size)))

  const renderSizes = () => {
    if (isNumeric) {
      // For numeric, show available sizes sorted
      const sortedNumeric = [...availableSizes].sort((a, b) => parseInt(a) - parseInt(b))
      return (
        <h2 className="text-white" style={{ fontSize: "25px", letterSpacing: "0.3em" }}>
          {sortedNumeric.map((size, index) => (
            <span key={index} style={{ marginRight: "0.5em", color: "white" }}>
              {size}
            </span>
          ))}
        </h2>
      )
    } else {
      // For alpha, show all with availability
      return (
        <h2 className="text-white" style={{ fontSize: "25px", letterSpacing: "0.3em" }}>
          {alphaSizes.map((size) => (
            <span
              key={size}
              style={{
                marginRight: "0.5em",
                color: availableSizes.includes(size) ? "white" : "#B43F3F",
              }}
            >
              {size}
            </span>
          ))}
        </h2>
      )
    }
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleProductClick}
      className="border border-gray-200 p-5 bg-black hover:bg-black transition duration-300 cursor-pointer"
    >
      <ProductImageTransition
        image1={product.images?.[0]?.image_url || ''}
        image2={product.images?.[1]?.image_url || ''}
        logo={product.logo}
        isHovered={isHovered}
      />

      <div className={`block my-4 ${isHovered ? "hidden" : "block"}`}>
        <h2 className="font-bold mb-2 text-gray-200 text-center" style={{ fontSize: "23px" }}>
          {product.name}
        </h2>
        <h2 className="text-lg font-semibold text-gray-200 text-center">{`DH ${product.price}`}</h2>
      </div>

      <div className={`text-sm text-gray-200 mt-2 ${isHovered ? "block" : "hidden"} text-center`}>
        {renderSizes()}
      </div>
    </div>
  )
}
