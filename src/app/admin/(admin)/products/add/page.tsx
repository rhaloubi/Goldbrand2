"use client"

import * as React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "../../../../../components/ui/button"
import { Input } from "../../../../../components/ui/input"
import { Label } from "../../../../../components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../../components/ui/select"
import { ImagePlus, X, ArrowLeft } from "lucide-react"
import Image from "next/image"
import axios from "axios"
import Cookies from "js-cookie"
import { Toaster, toast } from "sonner"

const MAX_IMAGES = 10

const ALPHA_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];

type SizeEntry = {
  size_type: 'ALPHA' | 'NUMERIC';
  size: string;
};

interface ApiError {
  message: string;
}

interface ApiErrorResponse {
  data: {
    message: string;
  };
}

export default function AddProductPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [images, setImages] = useState<File[]>([])
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [sizes, setSizes] = useState<SizeEntry[]>([]) // Added for multiple sizes
  const [currentSize, setCurrentSize] = useState<SizeEntry>({ size_type: 'ALPHA', size: '' }) // For adding new size
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    cost_price: '',
    // size: '', // Removed
    category: '',
    markname: '',
    stock_status: 'in_stock',
    discount: '0',
    gender: '',
    quantity: '0'
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: id === 'category' ? value.toLowerCase().trim() : value
    }))
  }

  const handleSelectChange = (value: string, field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files
    if (!fileList) return

    const files = Array.from(fileList)
    const remainingSlots = MAX_IMAGES - images.length

    if (files.length > remainingSlots) {
      toast.error(`You can only upload up to ${MAX_IMAGES} images`)
      return
    }

    const newUrls = files.map(file => URL.createObjectURL(file))
    
    setImages(prev => [...prev, ...files])
    setImageUrls(prev => [...prev, ...newUrls])
    e.target.value = ''
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
    setImageUrls(prev => {
      URL.revokeObjectURL(prev[index])
      return prev.filter((_, i) => i !== index)
    })
  }

  React.useEffect(() => {
    return () => imageUrls.forEach(URL.revokeObjectURL)
  }, [imageUrls])

  const addSize = () => {
    if (currentSize.size) {
      setSizes(prev => [...prev, currentSize]);
      setCurrentSize({ size_type: 'ALPHA', size: '' });
    }
  };

  const removeSize = (index: number) => {
    setSizes(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const token = Cookies.get('authToken')
      if (!token) throw new Error('Authentication token not found')

      const requiredFields = ['name', 'price', 'cost_price', 'category', 'markname', 'gender', 'quantity']
      const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData])
      
      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`)
      }

      if (images.length === 0) {
        throw new Error('Please upload at least one image')
      }

      const formDataToSend = new FormData()

      Object.entries(formData).forEach(([key, value]) => {
        if (value) formDataToSend.append(key, value)
      })

      images.forEach((image) => {
        formDataToSend.append('images', image)
      })

      const response = await axios.post('/api/products', formDataToSend, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        }
      });

      const productId = response.data.data.id; // Assuming the response returns the new product ID

      // Now add sizes
      for (const size of sizes) {
        await axios.post(`/api/products/${productId}/sizes`, size, {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });
      }

      toast.success('Product created successfully')
      router.push(`/admin/products?newProduct=true`)
      router.refresh()

    } catch (error) {
      console.error('Error creating product:', error)
      if (axios.isAxiosError(error) && error.response) {
        const errorResponse = error.response as ApiErrorResponse
        toast.error(errorResponse.data.message ?? 'Failed to create product')
      } else {
        toast.error(error instanceof Error ? error.message : 'Failed to create product')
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
            onClick={() => router.push('/admin/products')}
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="absolute left-10 bg-secondary text-secondary-foreground text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
              Back to Products
            </span>
          </Button>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Add Product</h1>
        </div>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 pb-3 border-b">
          Add a new product to your inventory.
        </p>

        <div className="space-y-4 sm:space-y-6">
          <div className="bg-card rounded-lg border p-3 sm:p-4 md:p-6">
            <h2 className="text-base sm:text-lg font-semibold mb-4">Product Details</h2>
            <div className="space-y-4">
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
                  <Input 
                    id="category" 
                    type="text" 
                    placeholder="T-shirt" 
                    required
                    value={formData.category}
                    onChange={handleInputChange}
                  />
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
              <div className="bg-card rounded-lg border p-3 sm:p-4 md:p-6">
                <h2 className="text-base sm:text-lg font-semibold mb-4">Sizes</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Size Type</Label>
                      <Select value={currentSize.size_type} onValueChange={(value: 'ALPHA' | 'NUMERIC') => setCurrentSize(prev => ({ ...prev, size_type: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ALPHA">Alpha</SelectItem>
                          <SelectItem value="NUMERIC">Numeric</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2 col-span-1 sm:col-span-2">
                      <Label>Size Value</Label>
                      {currentSize.size_type === 'ALPHA' ? (
                        <Select value={currentSize.size} onValueChange={(value) => setCurrentSize(prev => ({ ...prev, size: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                          <SelectContent>
                            {ALPHA_SIZES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Input 
                          type="number"
                          value={currentSize.size}
                          onChange={(e) => setCurrentSize(prev => ({ ...prev, size: e.target.value }))}
                          placeholder="Enter numeric size"
                        />
                      )}
                    </div>
                  </div>
                  <Button type="button" onClick={addSize}>Add Size</Button>
                  <div className="space-y-2">
                    {sizes.map((s, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span>{s.size_type}: {s.size}</span>
                        <Button variant="ghost" size="sm" onClick={() => removeSize(index)}><X className="h-4 w-4" /></Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select onValueChange={(value) => handleSelectChange(value, 'gender')}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="men">Men</SelectItem>
                      <SelectItem value="women">Women</SelectItem>
                      <SelectItem value="unisex">Kids</SelectItem>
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
            </div>
          </div>

          <div className="bg-card rounded-lg border p-3 sm:p-4 md:p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-base sm:text-lg font-semibold">Product Images</h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Upload up to {MAX_IMAGES} images. {imageUrls.length} of {MAX_IMAGES} used.
                </p>
              </div>
            </div>
            
            <div className="border-2 border-dashed rounded-lg p-4 sm:p-6 md:p-8">
              <input
                type="file"
                id="image-upload"
                multiple
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={handleImageSelect}
              />
              
              {imageUrls.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                    {imageUrls.map((url, index) => (
                      <div key={url} className="relative group aspect-square">
                        <Image
                          src={url}
                          alt={`Product image ${index + 1}`}
                          fill
                          className="rounded-lg object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  {imageUrls.length < MAX_IMAGES && (
                    <div className="mt-4 flex justify-center">
                      <Button 
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById('image-upload')?.click()}
                        className="w-full max-w-xs"
                      >
                        <ImagePlus className="h-4 w-4 mr-2" />
                        Add more images
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center">
                  <div className="flex flex-col items-center gap-2">
                    <ImagePlus className="h-8 w-8 sm:h-10 sm:w-10 text-muted-foreground" />
                    <p className="text-sm font-medium">Drop your images here</p>
                    <p className="text-xs text-muted-foreground">PNG or JPG (max. 5MB)</p>
                    <Button 
                      type="button"
                      variant="secondary" 
                      size="sm"
                      onClick={() => document.getElementById('image-upload')?.click()}
                    >
                      Select images
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => router.back()}
              className="w-full sm:w-auto"
            >
              Discard
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full sm:w-auto"
            >
              {isLoading ? "Publishing..." : "Publish"}
            </Button>
          </div>
        </form>
      </div>
    </main>

    
  )
}