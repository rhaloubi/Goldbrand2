"use client"

import type React from "react"
import { useEffect } from "react"
import gsap from "gsap"
import Navbar from "../navbar"

interface MobileNavigationProps {
  isOpen: boolean
  onToggle: () => void
  onNavigate: (category: string) => void
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ isOpen, onToggle, onNavigate }) => {
  useEffect(() => {
    const timeline = gsap.timeline()

    if (isOpen) {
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
  }, [isOpen])

  return (
    <>
      <div className="btn btn-hamburger z-99" onClick={onToggle}>
        <div className="btn-click">
          <div className="btn-icon">
            <div className="hamburger">
              <div className="bar before" />
              <div className="bar" />
              <div className="bar after" />
            </div>
          </div>
          <div className="btn-content">
            {isOpen ? (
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

      <nav
        aria-label="Navigation Overlay and Mobile"
        className={`navigation-full ${isOpen ? "active" : ""}`}
        data-navigation-status={isOpen ? "active" : "inactive"}
      >
        <Navbar onNavigate={onNavigate} />
      </nav>
    </>
  )
}

export default MobileNavigation
