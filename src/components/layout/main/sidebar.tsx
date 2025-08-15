"use client"

import { useState, forwardRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "~/components/ui/button"
import { X, Minus, Plus } from "lucide-react"

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  size: string
  quantity: number
}

interface CartSidebarProps {
  isVisible: boolean
  onClose: () => void
}

// Mock cart data
const mockCartItems: CartItem[] = [
  {
    id: "1",
    name: "CHI SALWA",
    price: 100.0,
    image: "/placeholder.svg?height=100&width=100",
    size: "XL",
    quantity: 1,
  },
  {
    id: "2",
    name: "URBAN RUNNER",
    price: 85.5,
    image: "/placeholder.svg?height=100&width=100",
    size: "L",
    quantity: 2,
  },
  {
    id: "3",
    name: "CLASSIC COMFORT",
    price: 120.0,
    image: "/placeholder.svg?height=100&width=100",
    size: "M",
    quantity: 1,
  },
  {
    id: "4",
    name: "SPORT ELITE",
    price: 95.0,
    image: "/placeholder.svg?height=100&width=100",
    size: "XL",
    quantity: 3,
  },
  {
    id: "5",
    name: "STREET STYLE",
    price: 110.0,
    image: "/placeholder.svg?height=100&width=100",
    size: "L",
    quantity: 1,
  },
  {
    id: "6",
    name: "PREMIUM WALK",
    price: 150.0,
    image: "/placeholder.svg?height=100&width=100",
    size: "M",
    quantity: 2,
  },
]

const CartSidebar = forwardRef<HTMLDivElement, CartSidebarProps>(({ isVisible, onClose }, ref) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(mockCartItems)

  const handleQuantityChange = (id: string, change: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(1, Math.min(10, item.quantity + change))
          return { ...item, quantity: newQuantity }
        }
        return item
      }),
    )
  }

  const handleRemove = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)

  if (!isVisible) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[8999]" onClick={onClose} />

      {/* Sidebar */}
      <div
        ref={ref}
        className="fixed right-0 top-0 h-full w-full md:w-3/5 bg-black border-l border-white flex flex-col z-[9000]"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-white flex-shrink-0">
          <h3 className="text-white font-bold text-4xl">CART :</h3>
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-white hover:text-yellow-400 hover:bg-transparent text-xl"
          >
            Close
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center border-b border-white pb-4 gap-4">
                {/* Product Image */}
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={87}
                  height={91}
                  className="w-[87px] h-[91px] border border-gray-600 object-cover flex-shrink-0"
                />

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-2xl">{item.name}</h3>
                  <p className="text-gray-400 text-base">Size: {item.size}</p>
                  <div className="text-white font-semibold text-xl mt-1">
                    DH {(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center mt-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleQuantityChange(item.id, -1)}
                      disabled={item.quantity <= 1}
                      className="px-2 py-1 bg-gray-700 text-white rounded-l-md hover:bg-gray-600 rounded-r-none"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="px-4 py-1 text-white bg-gray-800 border-y border-gray-600">{item.quantity}</span>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleQuantityChange(item.id, 1)}
                      disabled={item.quantity >= 10}
                      className="px-2 py-1 bg-gray-700 text-white rounded-r-md hover:bg-gray-600 rounded-l-none"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Remove Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemove(item.id)}
                  className="text-gray-400 hover:text-red-500 hover:bg-transparent p-1"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout Section */}
        <div className="bg-black p-4 border-t border-white flex-shrink-0">
          <div className="flex justify-between items-center border-b border-white pb-4 mb-4">
            <p className="text-white text-2xl font-semibold">CHECKOUT :</p>
            <p className="text-white text-2xl font-semibold">DH {totalPrice}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <Button
              asChild
              variant="secondary"
              className="bg-gray-800 hover:bg-gray-600 border border-gray-600 text-white rounded-full px-6 py-2 text-xl"
            >
              <Link href="/products">CONTINUE SHOPPING</Link>
            </Button>

            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-full px-6 py-2 text-xl">
              PROCEED TO CHECKOUT
            </Button>
          </div>
        </div>
      </div>
    </>
  )
})

CartSidebar.displayName = "CartSidebar"

export default CartSidebar
