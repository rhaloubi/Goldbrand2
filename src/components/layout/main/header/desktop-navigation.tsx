"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import UserIcon from "./user-icon"
import CartIcon from "./cart-icon"

interface DesktopNavigationProps {
  onNavigate: (category: string) => void
  isLoggedIn: boolean
  isMobile: boolean
  cartItemCount: number
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ onNavigate, isLoggedIn, isMobile, cartItemCount }) => {
  const [cartSidebarOpen, setCartSidebarOpen] = useState(false)

  const handleCategoryClick = (category: string) => {
    onNavigate(category)
  }

  const toggleCartSidebar = () => {
    setCartSidebarOpen((prev) => !prev)
  }

  return (
    <div className="main-nav-bar">
      <div className="row">
        <nav aria-label="Navigation Desktop">
          <ul>
            <li className="link large">
              <Link href="/products" className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>Products</span>
                    <span className="duplicate">Products</span>
                  </div>
                </div>
              </Link>
            </li>

            <li className="link large">
              <button onClick={() => handleCategoryClick("men")} className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>Men</span>
                    <span className="duplicate">Men</span>
                  </div>
                </div>
              </button>
            </li>

            <li className="link-logo">
              <Link href="/" className="link-logo-click">
                <h1 className="text-white text-[25px] text-center md:text-[33px]">골드 브랜드</h1>
              </Link>
            </li>

            <li className="link large">
              <button onClick={() => handleCategoryClick("women")} className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>Women</span>
                    <span className="duplicate">Women</span>
                  </div>
                </div>
              </button>
            </li>

            <li className="link large">
              <button onClick={() => handleCategoryClick("kids")} className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>Kids</span>
                    <span className="duplicate">Kids</span>
                  </div>
                </div>
              </button>
            </li>

            <li className="link large flex space-x-4">
              <UserIcon isLoggedIn={isLoggedIn} isMobile={isMobile} />
              <CartIcon onClick={toggleCartSidebar} itemCount={cartItemCount} />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default DesktopNavigation
