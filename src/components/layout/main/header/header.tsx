"use client"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import CartIcon from "../../../CartIcon"
import UserDropdown from "./UserDropdown"
import Sidebar from "../sidebar"
import Navbar from "../navbar"
import gsap from "gsap"
import WishlistButton from './WishlistButton'

const Header = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false)
  const [isSidebarVisible, setIsSidebarVisible] = useState(false)
  const sidebarRef = useRef(null)
  const router = useRouter()

  const toggleNavbar = () => {
    setIsNavbarOpen((prev) => !prev)
  }

  useEffect(() => {
    // Listen for cart updates
    const handleCartUpdate = () => {
      if (!isSidebarVisible) {
        toggleSidebar()
      }
    }

    window.addEventListener('cartUpdated', handleCartUpdate)
    return () => window.removeEventListener('cartUpdated', handleCartUpdate)
  }, [isSidebarVisible])

  const toggleSidebar = () => {
    const sidebar = sidebarRef.current
    if (sidebar) {
      gsap.to(sidebar, {
        x: isSidebarVisible ? "100%" : "0%",
        duration: 0.9,
        ease: "power2.out",
      })
      setIsSidebarVisible(!isSidebarVisible)
    }
  }

  const closeSidebar = () => {
    gsap.to(sidebarRef.current, {
      x: "100%",
      duration: 0.9,
      ease: "power2.out",
    })
    setIsSidebarVisible(false)
  }

  const handleGenderNavigation = (gender: string) => {
    if (window.location.pathname === "/products?gender=" + gender) {
      window.location.reload()
    } else {
      router.push("/products?gender=" + gender)
    }
  }

  useEffect(() => {
    const timeline = gsap.timeline()
    if (isNavbarOpen) {
      timeline
        .to(".navigation-shade", {
          opacity: 0.1,
          visibility: "visible",
          duration: 0.5,
        })
        .to(
          ".navigation-tile",
          {
            y: "0%",
            rotate: "0deg",
            scaleX: 1.02,
            scaleY: 1.05,
            stagger: 0.1,
            duration: 0.8,
            ease: "expo.out",
          },
          "-=0.5",
        )
        .to(
          ".navigation-center .link",
          {
            y: "0%",
            rotate: "0deg",
            duration: 0.8,
            stagger: 0.1,
            ease: "expo.out",
          },
          "-=0.8",
        )
    } else {
      timeline
        .to(".navigation-center .link", {
          y: "110%",
          rotate: "-6deg",
          duration: 0.5,
          stagger: 0.1,
          ease: "expo.in",
        })
        .to(
          ".navigation-tile",
          {
            y: "100%",
            rotate: "-6deg",
            scaleX: 1.2,
            scaleY: 1.05,
            stagger: 0.1,
            duration: 0.5,
            ease: "expo.in",
          },
          "-=0.5",
        )
        .to(
          ".navigation-shade",
          {
            opacity: 0,
            visibility: "hidden",
            duration: 0.3,
          },
          "-=0.5",
        )
    }
  }, [isNavbarOpen])

  return (
    <div className="flex bg-black text-white">
      <header>
        <div className="main-nav-bar" style={{ mixBlendMode: "difference" }}>
          <div className="row">
            <nav aria-label="Navigation Desktop">
              <ul>
                <li className="link large">
                  <Link href="/products" className="link-click">
                    <div className="link-content">
                      <div className="link-text">
                        <span>Product</span>
                        <span className="duplicate">Product</span>
                      </div>
                    </div>
                  </Link>
                </li>

                <li className="link large">
                  <button onClick={() => handleGenderNavigation("men")} className="link-click">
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
                    <h1 className="text-white text-[25px] text-center md:text-[33px]">GoldBrands</h1>
                  </Link>
                </li>

                <li className="link large">
                  <button onClick={() => handleGenderNavigation("kids")} className="link-click">
                    <div className="link-content">
                      <div className="link-text">
                        <span>Kids</span>
                        <span className="duplicate">Kids</span>
                      </div>
                    </div>
                  </button>
                </li>

                <li className="link large flex gap-4"> {/* More modern approach */}
                  <WishlistButton />
                  <UserDropdown />
                  <button onClick={toggleSidebar} className="link-click cart-button">
                    <div className="link-content">
                      <CartIcon />
                    </div>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="btn btn-hamburger" onClick={toggleNavbar}>
          <div className="btn-click">
            <div className="btn-icon">
              <div className="hamburger">
                <div className="bar before" />
                <div className="bar" />
                <div className="bar after" />
              </div>
            </div>
            <div className="btn-content">
              {isNavbarOpen ? (
                <div className="btn-text">
                  <span>Close</span>
                  <span className="duplicate">Close</span>
                </div>
              ) : (
                <div className="btn-text">
                  <span>Menu</span>
                  <span className="duplicate">Menu</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <nav
        aria-label="Navigation Overlay and Mobile"
        className={`navigation-full ${isNavbarOpen ? "active" : ""}`}
        data-navigation-status={isNavbarOpen ? "active" : "inactive"}
      >
        <Navbar />
      </nav>

      <Sidebar ref={sidebarRef} isVisible={isSidebarVisible} onClose={closeSidebar} />
    </div>
  )
}

export default Header
