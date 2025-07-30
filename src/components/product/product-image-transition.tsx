"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import Image from "next/image"

interface ProductImageTransitionProps {
  image1?: string
  image2?: string
  logo?: string
  isHovered: boolean
}

export const ProductImageTransition = ({ image1, image2, logo, isHovered }: ProductImageTransitionProps) => {
  const imageRef = useRef<HTMLImageElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const imageElement = imageRef.current
    if (imageElement) {
      gsap.fromTo(imageElement, { opacity: 0.9 }, { opacity: 1, duration: 1 })
    }
  }, [isHovered])

  const currentImage = isHovered && image2 ? image2 : image1

  return (
    <div
      style={{
        width: "100%",
        height: "0",
        paddingBottom: "100%",
        position: "relative",
        backgroundColor: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        border: "1px solid #e5e5e5",
        overflow: "hidden",
      }}
    >
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      {currentImage && (
        <Image
          ref={imageRef}
          src={currentImage} 
          alt="Product Image"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 33vw"
          onLoadingComplete={() => setIsLoading(false)}
        />
      )}
    </div>
  )
}
