"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { Toaster, toast } from "sonner"
import { ArrowLeft } from "lucide-react"
import * as React from "react"
import Cookies from "js-cookie"

import { Button } from "../../../../../components/ui/button"
import { ProductImageGallery } from "../../../../../components/products/product-image-gallery"
import { ProductDetailsSection } from "../../../../../components/products/product-details-section"

interface ProductImage {
  id: string
  image_url: string
  product_id: string
}

interface Size {
  id: string
  size: string
  type: 'ALPHA' | 'NUMERIC'
}

interface ProductData {
  id: string
  name: string
  price: number
  cost_price: number
  // size: string // removed
  sizes: Size[] // added
  category: string
  markname: string
  stock_status: string
  discount: number
  gender: string
  quantity: number
  images: ProductImage[]
}

interface ApiResponse {
  success: boolean
  data: ProductData
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ProductDetailsPage({ params }: PageProps) {
  const { id: productId } = React.use(params)
  const router = useRouter()
  const [product, setProduct] = useState<ProductData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    fetchProduct()
  }, [productId])

  const fetchProduct = async () => {
    try {
      const response = await axios.get<ApiResponse>(`/api/products/${productId}`)
      if (response.data.success) {
        setProduct(response.data.data)
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('Failed to load product details')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddImages = async (files: File[]) => {
    if (!product) return

    try {
      const token = Cookies.get('authToken')
      if (!token) throw new Error('Authentication token not found')

      const formData = new FormData()
      files.forEach((file) => {
        formData.append('images', file)
      })

      const response = await axios.post(
        `/api/products/${productId}/images`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          }
        }
      )

      if (response.data.success) {
        await fetchProduct()
        toast.success('Images added successfully')
      } else {
        throw new Error(response.data.message || 'Failed to add images')
      }
    } catch (error) {
      console.error('Error adding images:', error)
      toast.error(error instanceof Error ? error.message : 'Failed to add images')
    }
  }

  const handleDeleteImage = async (imageId: string) => {
    if (!product) return

    try {
      const token = Cookies.get('authToken')
      if (!token) throw new Error('Authentication token not found')

      const response = await axios.delete(
        `/api/products/${productId}/images/${imageId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (response.data.success) {
        await fetchProduct()
        toast.success('Image deleted successfully')
      } else {
        throw new Error(response.data.message || 'Failed to delete image')
      }
    } catch (error) {
      console.error('Error deleting image:', error)
      toast.error(error instanceof Error ? error.message : 'Failed to delete image')
    }
  }

  async function handleAddSize(size: string, type: 'ALPHA' | 'NUMERIC') {
    if (!product) return

    try {
      const token = Cookies.get('authToken')
      if (!token) throw new Error('Authentication token not found')

      const response = await axios.post(
        `/api/products/${productId}/sizes`,
        { size, size_type: type },  // Changed from { size, type }
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
      )

      if (response.data.success) {
        await fetchProduct()
        toast.success('Size added successfully')
      } else {
        throw new Error(response.data.message || 'Failed to add size')
      }
    } catch (error) {
      console.error('Error adding size:', error)
      toast.error(error instanceof Error ? error.message : 'Failed to add size')
    }
  }

  const handleDeleteSize = async (sizeId: string) => {
    if (!product) return

    try {
      const token = Cookies.get('authToken')
      if (!token) throw new Error('Authentication token not found')

      const response = await axios.delete(
        `/api/products/${productId}/sizes/${sizeId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (response.data.success) {
        await fetchProduct()
        toast.success('Size deleted successfully')
      } else {
        throw new Error(response.data.message || 'Failed to delete size')
      }
    } catch (error) {
      console.error('Error deleting size:', error)
      toast.error(error instanceof Error ? error.message : 'Failed to delete size')
    }
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const token = Cookies.get('authToken')
      if (!token) throw new Error('Authentication token not found')

      await axios.delete(`/api/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      toast.success('Product deleted successfully')
      router.push('/admin/products')
      router.refresh()
    } catch (error) {
      console.error('Error deleting product:', error)
      if (axios.isAxiosError(error)) {
        const errorResponse = error.response?.data as { message: string } | undefined
        toast.error(errorResponse?.message ?? 'Failed to delete product')
      } else {
        toast.error('Failed to delete product')
      }
    } finally {
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <Button onClick={() => router.push('/admin/products')}>Back to Products</Button>
      </div>
    )
  }

  return (
    <main className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-5xl mx-auto">
      <Toaster position="top-right" expand={true} richColors />
      <div className="w-full">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            className="group relative p-2"
            onClick={() => router.push('/admin/products')}
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="absolute left-10 bg-secondary text-secondary-foreground text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
              Back to Products
            </span>
          </Button>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Product Details</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProductImageGallery
            images={product.images}
            onAddImages={handleAddImages}
            onDeleteImage={handleDeleteImage}
          />
          <ProductDetailsSection
            {...product}
            sizes={product.sizes} // added
            onAddSize={handleAddSize} // added
            onDeleteSize={handleDeleteSize} // added
            onEdit={() => router.push(`/admin/products/${product.id}/edit`)}
            onDelete={handleDelete}
            isDeleting={isDeleting}
          />
        </div>
      </div>
    </main>
  )
}