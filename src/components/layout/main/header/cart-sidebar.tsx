"use client"

import type React from "react"
import { useState, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import ProductCard from "./product-card"
import { useCart } from "~/hooks/use-cart"
import { useProducts } from "~/hooks/use-products"

interface CartSidebarProps {
  cartItems: any[]
}

const CartSidebar: React.FC<CartSidebarProps> = ({ cartItems }) => {
  const [isVisible, setIsVisible] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const { removeFromCart, updateQuantity } = useCart()
  const { products } = useProducts({ gender: "men", limit: 5 })

  const toggleSidebar = () => {
    if (sidebarRef.current) {
      gsap.to(sidebarRef.current, {
        x: isVisible ? "100%" : "0%",
        duration: 0.9,
        ease: "power2.out",
      })
      setIsVisible(!isVisible)
    }
  }

  const closeSidebar = () => {
    if (sidebarRef.current) {
      gsap.to(sidebarRef.current, {
        x: "100%",
        duration: 0.9,
        ease: "power2.out",
      })
      setIsVisible(false)
    }
  }

  const handleRemove = (id: string, size: string) => {
    removeFromCart(id, size)
  }

  const handleQuantityChange = (id: string, size: string, change: number) => {
    const item = cartItems.find((item) => item.id === id && item.size === size)
    if (item) {
      const newQuantity = Math.max(1, Math.min(10, item.quantity + change))
      updateQuantity(id, size, newQuantity)
    }
  }

  const totalPrice = cartItems
    .reduce((total, item) => total + Number.parseFloat(item.price) * item.quantity, 0)
    .toFixed(2)

  return (
    <div
      ref={sidebarRef}
      className="fixed bg-black border-l h-full right-0 border-white flex flex-col md:flex-row w-full md:w-2/3"
      style={{ transform: "translateX(100%)", zIndex: 9000 }}
    >
      {/* Left section - Product suggestions */}
      <div className="w-full md:w-1/3 border-r border-white bg-black flex flex-col overflow-y-auto">
        <div className="border-b pl-7 pt-6 p-3 border-white">
          <h3 className="text-xl text-white font-bold mb-2" style={{ fontSize: "42px" }}>
            ANYTHING ELSE?
          </h3>
        </div>

        <div className="flex flex-col space-y-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => {
                /* handle product click */
              }}
            />
          ))}
        </div>
      </div>

      {/* Right section - Cart items */}
      <div className="w-full md:w-2/3 flex flex-col p-4 min-h-screen bg-black relative">
        <div className="flex justify-between items-center p-4 md:p-1 border-b border-white">
          <h3 className="text-xl text-white font-bold mb-4" style={{ fontSize: "36px" }}>
            CART:
          </h3>
          <button onClick={closeSidebar} className="text-white hover:text-[#F9D00F] text-[20px]">
            Close
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto mb-20">
          <div className="my-2 mb-[120px] sm:mb-[80px]">
            {cartItems.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center border-b border-white pr-6 pl-4 md:px-8 py-3 justify-between"
              >
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-[87px] h-[91px] md:w-[91px] md:h-[95px] border border-gray-600 object-cover"
                />

                <div className="flex-1 ml-4">
                  <h3 className="font-semibold text-white text-lg md:text-[25px]">{item.name}</h3>
                  <p className="text-sm md:text-[16px] text-gray-400">Size: {item.size}</p>
                  <div className="text-lg text-white font-semibold">
                    <span className="text-xl">Dh {(Number.parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                  </div>

                  {/* Quantity Counter */}
                  <div className="flex items-center mt-2">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.size, -1)}
                      className="px-2 py-1 bg-gray-700 text-white rounded-l-md"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-white bg-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.size, 1)}
                      className="px-2 py-1 bg-gray-700 text-white rounded-r-md"
                      disabled={item.quantity >= 10}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button onClick={() => handleRemove(item.id, item.size)} className="text-gray-400 hover:text-red-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout Section */}
        <div className="w-full fixed bottom-0 right-0 bg-black p-4 border-t border-white">
          <div className="flex justify-between items-center p-3 border-b border-white text-white text-lg font-semibold mb-4">
            <p className="text-white" style={{ fontSize: "26px" }}>
              CHECKOUT:
            </p>
            <p className="text-white" style={{ fontSize: "26px" }}>
              DH {totalPrice}
            </p>
          </div>

          <div className="flex flex-row p-2 justify-between">
            <Link
              href="/products"
              className="py-2 px-4 bg-gray-800 hover:bg-gray-600 border border-gray-600 text-white rounded-md"
              style={{ borderRadius: "20px" }}
              onClick={closeSidebar}
            >
              <span className="text-center text-[20px]">CONTINUE SHOPPING</span>
            </Link>

            <button
              className="py-2 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-md"
              style={{ borderRadius: "20px" }}
            >
              <span className="text-black text-[20px]">PROCEED TO CHECKOUT</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartSidebar
