"use client"
import { useState, useEffect, forwardRef, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import Image from 'next/image'
import { gsap } from "gsap"

interface CartItem {
  id: string
  name: string
  price: string
  images: { image_url: string }[]
  sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
  quantity: number
}

interface Product {
  id: string
  name: string
  price: string
  image: string
  images: { image_url: string }[]
  sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
  gender: string
}

interface SidebarProps {
  isVisible: boolean
  onClose: () => void
}
const ProductImageTransition = ({ images, isHovered }: { images: { image_url: string }[], isHovered: boolean }) => {
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;
    gsap.fromTo(imageElement, { opacity: 0 }, { opacity: 1, duration: 1 });
  }, [isHovered]);

  return (
    <div className="w-full h-80 md:h-80 relative bg-black flex justify-center items-center border-2 border-white overflow-hidden">
      <Image
        ref={imageRef}
        src={isHovered && images[1]?.image_url ? images[1].image_url : (images[0]?.image_url ?? "/placeholder.svg")}
        alt="Product Image"
        width={400}
        height={320}
        className="w-full h-full object-contain transition-opacity duration-500"
        priority={false}
      />
    </div>
  );
};

const ProductCard = ({ product, onClick }: { product: Product; onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false)
  const allSizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"]
  const availableSizes = product.sizes.map(s => s.size)

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => setIsHovered(false)

  return (
    <div 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave} 
      onClick={onClick} 
      className="relative pt-5 px-5 border-b cursor-pointer"
    > 
      <ProductImageTransition 
        images={product.images}
        isHovered={isHovered} 
      />
      <div className={`block my-4 ${isHovered ? 'hidden' : 'block'}`}>
        <h2 className="font-bold mb-2 text-white text-lg md:text-[25px]">
          {product.name}
        </h2>
        <h2 className="text-lg font-semibold text-white md:text-[20px]">{`DH ${product.price}`}</h2>
      </div>
      <div className={`text-sm text-white pt-4 pb-[80px] ${isHovered ? 'block' : 'hidden'}`}>
        <h2 className="text-white text-md md:text-[30px]">
          {allSizes.map(size => (
            <span
              key={size}
              className="mr-2"
              style={{
                color: availableSizes.includes(size) ? 'white' : '#B43F3F',
              }}
            >
              {size}
            </span>
          ))}
        </h2>
      </div>
    </div>
  )
}

const Sidebar = forwardRef<HTMLDivElement, SidebarProps>(({ isVisible, onClose }, ref) => {
  const [products, setProducts] = useState<Product[]>([])
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartItemCount, setCartItemCount] = useState(0)
  const router = useRouter()

  useEffect(() => {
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
  }, [])
  useEffect(() => {
  const loadCart = () => {
    const storedCart = sessionStorage.getItem("cartItems");
    const storedTimestamp = sessionStorage.getItem("cartTimestamp");
    const now = Date.now();
    const expirationTime = 24 * 60 * 60 * 1000; // 24 hours

    if (storedCart && storedTimestamp) {
      const timestamp = Number.parseInt(storedTimestamp, 10);
      if (now - timestamp < expirationTime) {
        const items = JSON.parse(storedCart).map((item: CartItem) => ({
          ...item,
          quantity: item.quantity || 1,
        }));
        setCartItems(items);
        setCartItemCount(items.length);
      } else {
        sessionStorage.removeItem("cartItems");
        sessionStorage.removeItem("cartTimestamp");
        setCartItems([]);
        setCartItemCount(0);
      }
    }
  };

  loadCart();

  window.addEventListener("cartUpdated", loadCart);

  return () => {
    window.removeEventListener("cartUpdated", loadCart);
  };
}, []);

useEffect(() => {
  if (cartItems.length > 0) {
    sessionStorage.setItem("cartItems", JSON.stringify(cartItems))
    sessionStorage.setItem("cartTimestamp", Date.now().toString())
  }
}, [cartItems])


  useEffect(() => {
    if (cartItems.length > 0) {
      sessionStorage.setItem("cartItems", JSON.stringify(cartItems))
      sessionStorage.setItem("cartTimestamp", Date.now().toString())
    }
  }, [cartItems])
  
  useEffect(() => {
  if (isVisible) {
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = '15px' // Prevent layout shift
  } else {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
  }

  return () => {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
  }
}, [isVisible])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/api/products")
        if (response.data && Array.isArray(response.data.data)) {
          // Get all products and shuffle them
          const allProducts = response.data.data
          const shuffled = allProducts.sort(() => 0.5 - Math.random())
          // Take first 3 products
          const randomProducts = shuffled.slice(0, 3)
          setProducts(randomProducts)
        }
      } catch (error) {
        console.error("Error fetching products:", error)
      }
    }

    fetchProducts()
  }, [])

  const handleProductClick = (id: string) => {
    router.push(`/products/${id}`)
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
    window.dispatchEvent(new CustomEvent('cartUpdated'))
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

  const totalPrice = cartItems
    .reduce((total, item) => total + Number.parseFloat(item.price) * item.quantity, 0)
    .toFixed(2)

  return (
    <div
      ref={ref}
      className="fixed bg-black border-l h-full right-0 border-white flex flex-col md:flex-row w-full md:w-2/3 md:transform-none md:translate-x-0 overflow-hidden"
      style={{ transform: "translateX(100%)", zIndex: "9000" }}
    >
      {/* Left section - ANYTHING ELSE? */}
      <div className="w-full md:w-1/3 border-r border-white bg-black flex flex-col overflow-y-auto md:overflow-y-auto overflow-x-hidden md:overflow-x-hidden md:order-1">
        <div className="border-b pl-7 pt-6 p-3 border-white">
          <h3 className="text-xl text-white font-bold mb-2" style={{ fontSize: "42px" }}>
            ANYTHING ELSE?
          </h3>
        </div>
        <div className="flex flex-col space-y-4 overflow-y-auto">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onClick={() => handleProductClick(product.id)} />
          ))}
        </div>
      </div>

      {/* Right section - YOUR BAG */}
      <div className="w-full md:w-2/3 flex flex-col p-4 md:p-4 min-h-screen bg-black md:order-2 relative overflow-y-auto">
        <div className="flex justify-between items-center p-4 md:p-1 border-b border-white">
          <h3 className="text-xl text-white font-bold mb-4" style={{ fontSize: "36px" }}>
            CART :
          </h3>
          <button onClick={onClose} className="text-[#F9D00F] hover:underline">
            <span className="text-white hover:text-[#F9D00F] text-[20px]">Close</span>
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
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={100} height={100}
                  loading="lazy"  // Lazy load
                  sizes="(max-width: 768px) 100vw, 35vw"   
                  className="w-[87px] h-[91px] md:w-[91px] md:h-[95px] border border-gray-600 object-cover"
                />
                <div className="flex-1 ml-4">
                  <h3 className="font-semibold text-white text-lg md:text-[25px]">{item.name}</h3>
                  <p className="text-sm md:text-[16px] text-gray-400">Size: {item.size}</p>
                  <div className="text-lg text-white font-semibold">
                    <span className="text-xl">DH {(Number.parseFloat(item.price) * item.quantity).toFixed(2)}</span>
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
        <div className="w-full md:w-2/3 fixed bottom-0 right-0 bg-black p-4 border-t border-white">
          <div className="flex justify-between items-center p-3 sm:p-3 border-b border-white text-white text-lg font-semibold mb-4">
            <p className="text-white" style={{ fontSize: "26px" }}>
              CHECKOUT :
            </p>
            <p className="text-white" style={{ fontSize: "26px" }}>
              DH {totalPrice}
            </p>
          </div>

          <div className="flex flex-row p-2 sm:p-0 justify-between">
            <Link
              href="/products"
              className="py-2 px-4 bg-gray-800 hover:bg-gray-600 border sm:mx-2 border-gray-600 text-white rounded-md mb-4 sm:mb-2 md:mb-0"
              style={{ borderRadius: "20px" }}
            >
              <span className="text-center text-[20px]">CONTINUE SHOPPING</span>
            </Link>

            <button
              className="py-2 px-4 bg-yellow-500 text-center hover:bg-yellow-600 sm:mx-2 text-white font-bold rounded-md mb-4 sm:mb-2 md:mb-0"
              style={{ borderRadius: "20px" }}
            >
              <span className="text-black text-[20px]">PROCEED TO CHECKOUT</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
})


Sidebar.displayName = "Sidebar"

export default Sidebar
