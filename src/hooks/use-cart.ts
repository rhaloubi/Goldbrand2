"use client"

import { useState, useEffect } from "react"

interface CartItem {
  id: string
  name: string
  price: string
  image: string
  size: string
  quantity: number
}

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartItemCount, setCartItemCount] = useState(0)

  useEffect(() => {
    const storedCart = sessionStorage.getItem("cartItems")
    const storedTimestamp = sessionStorage.getItem("cartTimestamp")
    const now = Date.now()
    const expirationTime = 24 * 60 * 60 * 1000 // 24 hours

    if (storedCart && storedTimestamp) {
      const timestamp = Number.parseInt(storedTimestamp, 10)
      if (now - timestamp < expirationTime) {
        const items = JSON.parse(storedCart).map((item: any) => ({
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
    if (cartItems.length > 0) {
      sessionStorage.setItem("cartItems", JSON.stringify(cartItems))
      sessionStorage.setItem("cartTimestamp", Date.now().toString())
    }
  }, [cartItems])

  const addToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === item.id && cartItem.size === item.size)

      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id && cartItem.size === item.size
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      }

      return [...prev, item]
    })
    setCartItemCount((prev) => prev + 1)
  }

  const removeFromCart = (id: string, size: string) => {
    const updatedCartItems = cartItems.filter((item) => !(item.id === id && item.size === size))
    setCartItems(updatedCartItems)
    setCartItemCount(updatedCartItems.length)
  }

  const updateQuantity = (id: string, size: string, quantity: number) => {
    setCartItems((prevItems) => {
      return prevItems.map((item) => {
        if (item.id === id && item.size === size) {
          return { ...item, quantity: Math.max(1, Math.min(10, quantity)) }
        }
        return item
      })
    })
  }

  const clearCart = () => {
    setCartItems([])
    setCartItemCount(0)
    sessionStorage.removeItem("cartItems")
    sessionStorage.removeItem("cartTimestamp")
  }

  return {
    cartItems,
    cartItemCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
}
