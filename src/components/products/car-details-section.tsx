"use client"

import { Calendar, Fuel, Settings, Users, Luggage, DoorOpen, CheckCircle, XCircle, Trash2 } from "lucide-react"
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

interface CarDetailsProps {
  id: number
  brand: string
  model: string
  year: number
  pricePerDay: string
  fuelType: string
  transmission: string
  hasAC: boolean
  seats: number
  luggageCapacity: number
  doors: number
  isAvailable: boolean
  description: string
  createdAt: string
  updatedAt: string
  onEdit: () => void
  onToggleAvailability: () => void
  onDelete: () => void
  isUpdating: boolean
  isDeleting: boolean
}

export function CarDetailsSection({
  id,
  brand,
  model,
  year,
  pricePerDay,
  fuelType,
  transmission,
  hasAC,
  seats,
  luggageCapacity,
  doors,
  isAvailable,
  description,
  createdAt,
  updatedAt,
  onEdit,
  onToggleAvailability,
  onDelete,
  isUpdating,
  isDeleting
}: CarDetailsProps) {
  const formatPrice = (price: string) => {
    return `${Number.parseFloat(price).toFixed(2)} MAD`
  }

  const capitalizeFirst = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              {brand} {model}
            </h1>
            <p className="text-sm text-gray-500">Admin Dashboard - Car Management</p>
          </div>
          <Badge variant={isAvailable ? "default" : "secondary"}>
            {isAvailable ? (
              <>
                <CheckCircle className="w-3 h-3 mr-1" />
                Available
              </>
            ) : (
              <>
                <XCircle className="w-3 h-3 mr-1" />
                Unavailable
              </>
            )}
          </Badge>
        </div>
        <div className="flex items-center space-x-4 text-gray-600">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {year}
          </div>
          <div className="text-2xl font-bold text-primary">{formatPrice(pricePerDay)}/day</div>
        </div>
      </div>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700">{description}</p>
        </CardContent>
      </Card>

      {/* Specifications */}
      <Card>
        <CardHeader>
          <CardTitle>Specifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Fuel className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Fuel Type:</span>
              <span className="font-medium">{capitalizeFirst(fuelType)}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Settings className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Transmission:</span>
              <span className="font-medium">{capitalizeFirst(transmission)}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Seats:</span>
              <span className="font-medium">{seats}</span>
            </div>

            <div className="flex items-center space-x-2">
              <DoorOpen className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Doors:</span>
              <span className="font-medium">{doors}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Luggage className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Luggage:</span>
              <span className="font-medium">{luggageCapacity} bags</span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Air Conditioning:</span>
              <span className="font-medium">{hasAC ? "Yes" : "No"}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
          className="w-full" 
          size="lg"
          onClick={onEdit}
        >
          <Settings className="w-4 h-4 mr-2" />
          Edit Car Details
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            size="lg"
            onClick={onToggleAvailability}
            disabled={isUpdating}
          >
            {isUpdating ? "Updating..." : isAvailable ? "Mark Unavailable" : "Mark Available"}
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="lg" disabled={isDeleting}>
                <Trash2 className="w-4 h-4 mr-2" />
                {isDeleting ? "Deleting..." : "Delete Car"}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Car</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete this car? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={onDelete}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Additional Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-xs text-gray-500 space-y-1">
            <p>Car ID: {id}</p>
            <p>Listed: {new Date(createdAt).toLocaleDateString()}</p>
            <p>Last Updated: {new Date(updatedAt).toLocaleDateString()}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 