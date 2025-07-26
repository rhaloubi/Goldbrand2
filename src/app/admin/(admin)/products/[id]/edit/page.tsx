"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "../../../../../../components/ui/button"
import { Input } from "../../../../../../components/ui/input"
import { Label } from "../../../../../../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../../../components/ui/select"
import { ArrowLeft } from "lucide-react"
import axios from "axios"
import Cookies from "js-cookie"
import { Toaster, toast } from "sonner"

interface ProductData {
  id: string
  name: string
  price: number
  cost_price: number
  size: string
  category: string
  markname: string
  stock_status: string
  discount: number
  gender: string
  quantity: number
  images: {
    id: string
    image_url: string
    product_id: string
  }[]
}

interface ApiResponse {
  success: boolean
  data: ProductData
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default function EditProductPage({ params }: PageProps) {
  const { id: productId } = React.use(params)
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    cost_price: '',
    size: '',
    category: '',
    markname: '',
    stock_status: '',
    discount: '',
    gender: '',
    quantity: ''
  })

  useEffect(() => {
    fetchProductData()
  }, [productId])

  const fetchProductData = async () => {
    try {
      const response = await axios.get<ApiResponse>(`/api/products/${productId}`)
      if (response.data.success) {
        const product = response.data.data
        setFormData({
          name: product.name,
          price: product.price.toString(),
          cost_price: product.cost_price.toString(),
          size: product.size,
          category: product.category,
          markname: product.markname,
          stock_status: product.stock_status,
          discount: product.discount.toString(),
          gender: product.gender,
          quantity: product.quantity.toString()
        })
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('Failed to load product details')
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
  }

  const handleSelectChange = (value: string, field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const token = Cookies.get('authToken')
      if (!token) throw new Error('Authentication token not found')

      const requiredFields = ['name', 'price', 'cost_price', 'size', 'category', 'markname', 'gender', 'quantity']
      const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData])
      
      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`)
      }

      await axios.put(`/api/products/${productId}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      })

      toast.success('Product updated successfully')
      router.push(`/admin/products/${productId}`)
      router.refresh()

    } catch (error) {
      console.error('Error updating product:', error)
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message ?? 'Failed to update product')
      } else {
        toast.error(error instanceof Error ? error.message : 'Failed to update product')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-5xl mx-auto">
      <Toaster position="top-right" expand={true} richColors />
      <div className="w-full">
        <div className="flex items-center gap-4 mb-2">
          <Button
            variant="ghost"
            className="group relative p-2"
            onClick={() => router.push(`/admin/products/${productId}`)}
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="absolute left-10 bg-secondary text-secondary-foreground text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
              Back to Product
            </span>
          </Button>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Edit Product</h1>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="bg-card rounded-lg border p-3 sm:p-4 md:p-6">
            <h2 className="text-base sm:text-lg font-semibold mb-4">Product Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  placeholder="Product name" 
                  required 
                  className="max-w-xl"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price</Label>
                  <Input 
                    id="price" 
                    type="number" 
                    step="0.01" 
                    placeholder="0.00" 
                    required
                    value={formData.price}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cost_price">Cost Price</Label>
                  <Input 
                    id="cost_price" 
                    type="number" 
                    step="0.01" 
                    placeholder="0.00" 
                    required
                    value={formData.cost_price}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={formData.category}
                    onValueChange={(value) => handleSelectChange(value, 'category')}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rings">Rings</SelectItem>
                      <SelectItem value="necklaces">Necklaces</SelectItem>
                      <SelectItem value="bracelets">Bracelets</SelectItem>
                      <SelectItem value="earrings">Earrings</SelectItem>
                      <SelectItem value="watches">Watches</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="markname">Brand</Label>
                  <Input 
                    id="markname" 
                    placeholder="Brand name" 
                    required
                    value={formData.markname}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="size">Size</Label>
                  <Input 
                    id="size" 
                    placeholder="Product size" 
                    required
                    value={formData.size}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select 
                    value={formData.gender}
                    onValueChange={(value) => handleSelectChange(value, 'gender')}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="men">Men</SelectItem>
                      <SelectItem value="women">Women</SelectItem>
                      <SelectItem value="unisex">Unisex</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input 
                    id="quantity" 
                    type="number" 
                    placeholder="0" 
                    required
                    value={formData.quantity}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="discount">Discount (%)</Label>
                  <Input 
                    id="discount" 
                    type="number" 
                    placeholder="0" 
                    min="0"
                    max="100"
                    value={formData.discount}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => router.back()}
                  className="w-full sm:w-auto"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full sm:w-auto"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}