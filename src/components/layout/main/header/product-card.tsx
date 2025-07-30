"use client"

import type React from "react"

interface Product {
  id: string
  name: string
  image: string
  price: string
}

interface ProductCardProps {
  product: Product
  onClick: () => void
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="flex items-center p-4 border-b border-white cursor-pointer hover:bg-gray-900" onClick={onClick}>
      <img
        src={product.image || "/placeholder.svg"}
        alt={product.name}
        className="w-16 h-16 object-cover border border-gray-600"
      />
      <div className="ml-4">
        <h4 className="text-white font-semibold">{product.name}</h4>
        <p className="text-gray-400">Dh {product.price}</p>
      </div>
    </div>
  )
}

export default ProductCard
