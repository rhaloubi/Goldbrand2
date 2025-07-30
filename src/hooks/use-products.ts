"use client"

import { useState, useEffect } from "react"
import axios from "axios"

interface UseProductsOptions {
  gender?: string
  limit?: number
}

export const useProducts = (options: UseProductsOptions = {}) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)

        let filteredProducts = response.data

        if (options.gender) {
          filteredProducts = filteredProducts.filter((product: any) => product.gender === options.gender)
        }

        if (options.limit) {
          filteredProducts = filteredProducts.slice(0, options.limit)
        }

        setProducts(filteredProducts)
      } catch (err) {
        setError("Error fetching products")
        console.error("Error fetching products:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [options.gender, options.limit])

  return { products, loading, error }
}
