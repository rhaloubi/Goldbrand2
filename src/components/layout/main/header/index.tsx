"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import DesktopNavigation from "./desktop-navigation"
import MobileNavigation from "./mobile-navigation"
import UserDropdown from "./user-dropdown"
import CartSidebar from "./cart-sidebar"
import { useCart } from "~/hooks/use-cart"
import { useAuth } from "~/hooks/use-auth"

const Header = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const router = useRouter()
  const { cartItems, cartItemCount } = useCart()
  const { isLoggedIn } = useAuth()

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const toggleNavbar = () => {
    setIsNavbarOpen((prev) => !prev)
  }

  const handleNavigation = (category: string) => {
    router.push(`/products?category=${category}`)
  }

  return (
    <div className="flex bg-black text-white">
      <header className="w-full">
        <DesktopNavigation
          onNavigate={handleNavigation}
          isLoggedIn={isLoggedIn}
          isMobile={isMobile}
          cartItemCount={cartItemCount}
        />

        <MobileNavigation isOpen={isNavbarOpen} onToggle={toggleNavbar} onNavigate={handleNavigation} />
      </header>

      <UserDropdown isLoggedIn={isLoggedIn} />
      <CartSidebar cartItems={cartItems} />
    </div>
  )
}

export default Header
