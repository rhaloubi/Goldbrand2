"use client"
import { useState, useEffect, forwardRef, useRef } from "react"
import Link from "next/link"
import Image from "next/image"

interface CartItem {
  id: string
  name: string
  price: string
  image?: string
  images: { image_url: string }[]
  sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
  size: string
  quantity: number
}

interface SidebarProps {
  isVisible: boolean
  onClose: () => void
}

const Sidebar = forwardRef<HTMLDivElement, SidebarProps>(({ isVisible, onClose }, ref) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartItemCount, setCartItemCount] = useState(0)
  const [isInitialized, setIsInitialized] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loadCart = (isInitialLoad = false) => {
      const storedCart = sessionStorage.getItem("cartItems")
      const storedTimestamp = sessionStorage.getItem("cartTimestamp")
      const now = Date.now()
      const expirationTime = 24 * 60 * 60 * 1000 // 24 hours

      if (storedCart && storedTimestamp) {
        const timestamp = Number.parseInt(storedTimestamp, 10)
        if (now - timestamp < expirationTime) {
          const items = JSON.parse(storedCart).map((item: CartItem) => ({
            ...item,
            quantity: item.quantity || 1,
          }))
          setCartItems(items)
          setCartItemCount(items.length)
        } else {
          sessionStorage.removeItem("cartItems")
          sessionStorage.removeItem("cartTimestamp")
          setCartItems([])
          setCartItemCount(0)
        }
      }
      
      if (isInitialLoad) {
        setIsInitialized(true)
      }
    }

    // Initial load - don't dispatch events
    loadCart(true)
    
    // Listen for cart updates from other components
    const handleCartUpdate = () => loadCart(false)
    window.addEventListener("cartUpdated", handleCartUpdate)

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate)
    }
  }, [])

  useEffect(() => {
    // Only update sessionStorage after initial load and when cart actually changes
    if (isInitialized && cartItems.length > 0) {
      sessionStorage.setItem("cartItems", JSON.stringify(cartItems))
      sessionStorage.setItem("cartTimestamp", Date.now().toString())
    }
  }, [cartItems, isInitialized])

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = ""
    }
  }, [isVisible])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref && "current" in ref && ref.current && !ref.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isVisible) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isVisible, onClose, ref])

  const handleScrollContainerScroll = (e: React.UIEvent<HTMLDivElement>) => {
    e.stopPropagation()
  }
  
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current
    if (container) {
      const { scrollTop, scrollHeight, clientHeight } = container
      const isAtTop = scrollTop === 0
      const isAtBottom = scrollTop + clientHeight >= scrollHeight

      // Only prevent default if we're not at the boundaries or scrolling within bounds
      if ((!isAtTop && e.deltaY < 0) || (!isAtBottom && e.deltaY > 0)) {
        e.stopPropagation()
      }
    }
  }

  const handleRemove = (id: string, size: string) => {
    const updatedCartItems = cartItems.filter((item) => !(item.id === id && item.size === size))
    setCartItems(updatedCartItems)
    setCartItemCount(updatedCartItems.length)

    // Update session storage
    if (updatedCartItems.length > 0) {
      sessionStorage.setItem("cartItems", JSON.stringify(updatedCartItems))
      sessionStorage.setItem("cartTimestamp", Date.now().toString())
    } else {
      sessionStorage.removeItem("cartItems")
      sessionStorage.removeItem("cartTimestamp")
    }

    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  const handleQuantityChange = (id: string, size: string, change: number) => {
    setCartItems((prevItems) => {
      return prevItems.map((item) => {
        if (item.id === id && item.size === size) {
          const newQuantity = Math.max(1, Math.min(10, item.quantity + change))
          return { ...item, quantity: newQuantity }
        }
        return item
      })
    })
  }
  
  const handleCheckout = () => {
    const message = `Bonjour, je souhaite commander ces articles :\n\n${cartItems.map(item => 
      `🛍️ Produit: ${item.name}\n` +
      `📏 Taille: ${item.size}\n` +
      `💰 Prix: ${item.price} DH\n` +
      `📦 Quantité: ${item.quantity}\n` +
      `💵 Total: ${(Number.parseFloat(item.price) * item.quantity).toFixed(2)} DH\n`
    ).join('\n')}\n💰 Total de la commande: ${totalPrice} DH`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = '212663579556';
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  }

  const totalPrice = cartItems
    .reduce((total, item) => total + Number.parseFloat(item.price) * item.quantity, 0)
    .toFixed(2)

  // Don't render anything until initialized to prevent flash
  if (!isInitialized) {
    return null
  }

  return (
    <>
      {isVisible && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[8999]" onClick={onClose} />}

      <div
        ref={ref}
        onWheel={handleWheel}
        className="fixed right-0 top-0 h-full w-full md:w-3/5 bg-black border-l border-white flex flex-col z-[9000] md:transform-none md:translate-x-0"
        style={{ transform: "translateX(100%)", zIndex: "9000" }}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-6 border-b border-white flex-shrink-0">
          <h3 className="text-white font-bold text-4xl">CART :</h3>
          <button onClick={onClose} className="text-[#F9D00F] hover:underline">
            <span className="text-white hover:text-[#F9D00F] text-[20px]">Close</span>
          </button>
        </div>

        {/* Scrollable Cart Items */}
        <div 
          onScroll={handleScrollContainerScroll}
          onWheel={handleWheel}
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar"
        >
          <div className="p-4 space-y-4">
            {cartItems.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center border-b border-white pb-4 gap-4"
              >
                <Image
                  src={item.images?.[0]?.image_url || item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={87}
                  height={91}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="w-[87px] h-[91px] border border-gray-600 object-cover flex-shrink-0"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-white text-2xl">{item.name}</h3>
                  <p className="text-gray-400 text-base">Size: {item.size}</p>
                  <div className="text-white font-semibold text-xl mt-1">
                    <span>DH </span>
                    <span>{(Number.parseFloat(item.price) * item.quantity).toFixed(2)} </span>
                  </div>

                  <div className="flex items-center mt-2">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.size, -1)}
                      className="px-2 py-1 bg-gray-700 text-white rounded-l-md hover:bg-gray-600"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-white bg-gray-800 border-y border-gray-600">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.size, 1)}
                      className="px-2 py-1 bg-gray-700 text-white rounded-r-md hover:bg-gray-600"
                      disabled={item.quantity >= 10}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => handleRemove(item.id, item.size)}
                  className="text-gray-400 hover:text-red-500 p-1"
                >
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
        <div className="bg-black p-4 border-t border-white flex-shrink-0">
          <div className="flex justify-between items-center border-b border-white pb-4 mb-4">
            <p className="text-white text-2xl font-semibold">CHECKOUT :</p>
            <p className="text-white text-2xl font-semibold">DH {totalPrice}</p>
          </div>

          <div className="flex flex-col py-2 sm:flex-row gap-4 justify-between">
            <Link
              href="/products"
              className="py-2 px-6 bg-gray-800 hover:bg-gray-600 border border-gray-600 text-white rounded-full text-xl text-center"
            >
              CONTINUE SHOPPING
            </Link>

            <button 
              onClick={handleCheckout} 
              className="py-2 px-6 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-full text-xl cursor-pointer"
            >
              <span>COMMANDER VIA WHATSAPP</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
})

Sidebar.displayName = "Sidebar"

export default Sidebar