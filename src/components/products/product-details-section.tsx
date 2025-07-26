"use client"

import { Package, Tag, ShoppingBag, CheckCircle, XCircle, Trash2 } from "lucide-react"
import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog"

interface ProductDetailsProps {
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
  onEdit: () => void
  onDelete: () => void
  isDeleting: boolean
}

export function ProductDetailsSection({
  id,
  name,
  price,
  cost_price,
  size,
  category,
  markname,
  stock_status,
  discount,
  gender,
  quantity,
  onEdit,
  onDelete,
  isDeleting
}: ProductDetailsProps) {
  const formatPrice = (price: number) => {
    return price.toFixed(2)
  }

  const calculateDiscountedPrice = (price: number, discount: number) => {
    return price - (price * discount) / 100
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{name}</h1>
            <p className="text-sm text-gray-500">Admin Dashboard - Product Management</p>
          </div>
          <Badge
            variant={quantity > 0 ? "default" : "destructive"}
            className={quantity > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
          >
            {quantity > 0 ? (
              <>
                <CheckCircle className="w-3 h-3 mr-1" />
                In Stock
              </>
            ) : (
              <>
                <XCircle className="w-3 h-3 mr-1" />
                Out of Stock
              </>
            )}
          </Badge>
        </div>
        <div className="flex items-center space-x-4 text-gray-600">
          <div className="flex items-center">
            <Tag className="w-4 h-4 mr-1" />
            {markname}
          </div>
          <div className="text-2xl font-bold text-primary">
          {formatPrice(calculateDiscountedPrice(price, discount))}dh
            {discount > 0 && (
              <span className="ml-2 text-sm line-through text-gray-500">
                {formatPrice(price)}dh
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Product Information */}
      <Card>
        <CardHeader>
          <CardTitle>Product Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Package className="w-4 h-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Category</p>
                <p className="text-sm text-gray-500">{category}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Tag className="w-4 h-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Size</p>
                <p className="text-sm text-gray-500">{size}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Stock Status</p>
                <p className="text-sm text-gray-500">{stock_status}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Package className="w-4 h-4 text-gray-500" />
              <div>
                <p className="text-sm font-medium">Quantity</p>
                <p className="text-sm text-gray-500">{quantity}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Information */}
      <Card>
        <CardHeader>
          <CardTitle>Pricing Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium">Regular Price</p>
              <p className="text-2xl font-bold">{formatPrice(price)}dh</p>
            </div>
            <div>
              <p className="text-sm font-medium">Cost Price</p>
              <p className="text-2xl font-bold">{formatPrice(cost_price)}dh</p>
            </div>
            <div>
              <p className="text-sm font-medium">Discount</p>
              <p className="text-2xl font-bold">{discount}%</p>
            </div>
            <div>
              <p className="text-sm font-medium">Final Price</p>
              <p className="text-2xl font-bold text-green-600">
                {formatPrice(calculateDiscountedPrice(price, discount))}dh
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          className="flex-1"
          onClick={onEdit}
        >
          Edit Product
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="destructive"
              className="flex-1"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Product
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Product</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this product? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={onDelete}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}