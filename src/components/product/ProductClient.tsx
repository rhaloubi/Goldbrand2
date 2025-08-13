"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import type { Product, Filters, SelectedFilters } from "../../types/product"
import { FilterSidebar } from "./filter-sidebar"
import { DesktopSidebar } from "./desktop-sidebar"
import { FilterToggleButton } from "./filter-toggle-button"
import { ProductCard } from "./product-card"
import { Pagination } from "./pagination"
import { Skeleton } from "../ui/skeleton"
import { Input } from "../ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Button } from "../ui/button"
import { toast } from "sonner"

type ProductClientProps = {
  initialProducts: Product[]
}

export default function ProductClient({ initialProducts }: ProductClientProps) {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [currentPage, setCurrentPage] = useState(1)
  const [isSidebarVisible, setSidebarVisible] = useState(false)
  const [isSidebarHidden, setIsSidebarHidden] = useState(false)
  const [sortOption, setSortOption] = useState("new-to-old")
  const [searchQuery, setSearchQuery] = useState("")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const productsPerPage = 8

  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    brands: [],
    types: [],
    sizes: [],
    genders: [],
  })

  const [filters, setFilters] = useState<Filters>({
    brands: [],
    types: [],
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
    genders: ["men", "women", "kids"],
    priceRange: [0, 100000],
  })

  // Update filters from initial products
  useEffect(() => {
    try {
      setIsLoading(true)
      const brands = [...new Set(initialProducts.map((p) => p.markname))]
      const types = [...new Set(initialProducts.map((p) => p.category))]
      const minPrice = Math.min(...initialProducts.map((p) => p.price))
      const maxPrice = Math.max(...initialProducts.map((p) => p.price))
      const sizes = [...new Set(initialProducts.flatMap(p => p.sizes.map(s => s.size)))]
  
      setFilters((prev) => ({ ...prev, brands, types, sizes, priceRange: [minPrice, maxPrice] }))
      setPriceRange([minPrice, maxPrice])
      setProducts(sortProducts(initialProducts, sortOption))
      setError(null)
    } catch (err) {
      setError("Failed to process products")
      console.error("Error processing products:", err)
    } finally {
      setIsLoading(false)
    }
  }, [sortOption, initialProducts])

  const sortProducts = (prods: Product[], option: string) => {
    return [...prods].sort((a, b) => {
      switch (option) {
        case "new-to-old":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        case "old-to-new":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        case "price-low-to-high":
          return a.price - b.price
        case "price-high-to-low":
          return b.price - a.price
        default:
          return 0
      }
    })
  }

  const filterProducts = (prods: Product[]) => {
    if (!Array.isArray(prods)) {
      console.error("prods is not an array:", prods)
      return []
    }
    return prods.filter((product) => {
      const matchesBrand = selectedFilters.brands.length === 0 || selectedFilters.brands.includes(product.markname)
      const matchesType = selectedFilters.types.length === 0 || selectedFilters.types.includes(product.category)
      const matchesSize =
        selectedFilters.sizes.length === 0 ||
        selectedFilters.sizes.some(size => product.sizes.some(s => s.size === size))
      const matchesGender = selectedFilters.genders.length === 0 || selectedFilters.genders.includes(product.gender)
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesSearchQuery =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.markname.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesBrand && matchesType && matchesSize && matchesGender && matchesPrice && matchesSearchQuery
    })
  }

  const toggleFilter = (category: keyof SelectedFilters, value: string) => {
    setSelectedFilters((prevFilters) => {
      const isSelected = prevFilters[category].includes(value)
      if (isSelected) {
        return {
          ...prevFilters,
          [category]: prevFilters[category].filter((item) => item !== value),
        }
      } else {
        return {
          ...prevFilters,
          [category]: [...prevFilters[category], value],
        }
      }
    })
  }

  const handleSortChange = (value: string) => {
    setSortOption(value)
  }

  const handlePriceChange = (range: [number, number]) => {
    setPriceRange(range)
  }

  const toggleSidebarVisibility = () => {
    setSidebarVisible(!isSidebarVisible)
  }

  const toggleHideSidebar = () => {
    setIsSidebarHidden(!isSidebarHidden)
  }

  // Handle gender parameter
  useEffect(() => {
    const genderParam = searchParams.get("gender")
    const categoryParam = searchParams.get("category")

    setSelectedFilters((prev) => ({
      ...prev,
      genders: genderParam ? [genderParam] : prev.genders,
      types: categoryParam ? [categoryParam] : prev.types
    }))
  }, [searchParams])

  const filteredProducts = filterProducts(products)
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-white">
        <div className="text-center">
          <p className="text-xl mb-4">Error loading products</p>
          <Button onClick={() => window.location.reload()} variant="outline" className="text-white border-white">
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  if (initialProducts.length === 0 && !isLoading) {
    return <div className="text-white text-center py-8">No products found. Please try again later.</div>
  }

  return (
    <>
      {/* Search Bar */}
      <div className="mb-6">
        <Input
          type="text"
          placeholder="Search products"
          className="border-b pt-2 pb-2 pr-3 mr-4 ml-4 pl-7 sm:ml-5 sm:mr-7 w-full bg-black text-white border-white"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Controls */}
      <div className="border-b flex flex-col sm:flex-row items-center sm:justify-between sm:pr-8 sm:pl-8 pb-4">
        <FilterToggleButton toggleVisibility={() => setSidebarVisible(!isSidebarVisible)} />
        <FilterSidebar
          isVisible={isSidebarVisible}
          toggleVisibility={() => setSidebarVisible(!isSidebarVisible)}
          filters={filters}
          selectedFilters={selectedFilters}
          toggleFilter={toggleFilter}
          priceRange={priceRange}
          handlePriceChange={setPriceRange}
          products={products}
        />

        <div className="flex-1 flex justify-center">
          <Button
            variant="ghost"
            className="text-sm hidden sm:block hover:bg-transparent"
            onClick={() => setIsSidebarHidden(!isSidebarHidden)}
          >
            <h2 className="text-gray-400 hover:underline hover:text-[#F9D00F]" style={{ fontSize: "20px" }}>
              {isSidebarHidden ? "Show Sidebar" : "Hide Sidebar"}
            </h2>
          </Button>
        </div>

        <div className="w-full sm:w-auto p-3 sm:flex-row sm:justify-end gap-4 sm:gap-6 border-b border-t sm:border-none">
          <Select value={sortOption} onValueChange={handleSortChange}>
            <SelectTrigger className="font-formula-condensed font-bold uppercase text-white bg-black text-lg leading-tight border-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-black border-white">
              <SelectItem value="new-to-old" className="text-white hover:bg-gray-800">
                Date, new to old
              </SelectItem>
              <SelectItem value="old-to-new" className="text-white hover:bg-gray-800">
                Date, old to new
              </SelectItem>
              <SelectItem value="price-low-to-high" className="text-white hover:bg-gray-800">
                Price, low to high
              </SelectItem>
              <SelectItem value="price-high-to-low" className="text-white hover:bg-gray-800">
                Price, high to low
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row ">
        <DesktopSidebar
          isSidebarHidden={isSidebarHidden}
          filters={filters}
          selectedFilters={selectedFilters}
          toggleFilter={toggleFilter}
          priceRange={priceRange}
          handlePriceChange={setPriceRange}
          products={products}
        />

        <div
          className={`w-full ${isSidebarHidden ? "sm:w-full" : "sm:w-2/3"} border grid grid-cols-2 ${
            isSidebarHidden ? "sm:grid-cols-3" : "sm:grid-cols-2"
          } transition-all duration-1400 ease-in-out `}
        >
          {isLoading
            ? // Loading skeletons
              Array.from({ length: productsPerPage }).map((_, index) => (
                <ProductCardSkeleton key={`product-skeleton-${index}`} />
              ))
            : currentProducts.map((product) => <ProductCard key={product.id} product={product} />)}

          {!isLoading && currentProducts.length === 0 && (
            <div className="col-span-full text-center text-white py-8">
              <p className="text-xl">No products match your filters</p>
              <p className="text-gray-400 mt-2">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
      {!isLoading &&  (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      )}

    </>
  )
}

const ProductCardSkeleton = () => {
  return (
    <div className="border border-gray-200 p-5 bg-black">
      {/* Image Skeleton */}
      <Skeleton className="w-full h-[250px] md:h-[300px] bg-gray-700 mb-4" />

      {/* Content Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-6 w-3/4 bg-gray-600 mx-auto" />
        <Skeleton className="h-5 w-1/2 bg-gray-600 mx-auto" />
      </div>
    </div>
  )
}


const addToCart = (product: Product, selectedSize: string) => {
  try {
    // Get existing cart items
    const existingCart = sessionStorage.getItem("cartItems")
    const cartItems = existingCart ? JSON.parse(existingCart) : []

    // Check if item with same product ID and size already exists
    const existingItem = cartItems.find(
      item => item.id === product.id && item.size === selectedSize
    )

    if (existingItem) {
      toast.error(`${product.name} with size ${selectedSize} is already in your cart`)
      return
    }

    // Add new item
    const newItem = {
      id: product.id,
      name: product.name,
      price: product.price.toString(),
      image: product.images[0]?.image_url || "",
      size: selectedSize,
      quantity: 1
    }

    cartItems.push(newItem)

    // Update session storage
    sessionStorage.setItem("cartItems", JSON.stringify(cartItems))
    sessionStorage.setItem("cartTimestamp", Date.now().toString())

    // Notify other components
    window.dispatchEvent(new CustomEvent('cartUpdated'))

    // Show success toast
    toast.success(`${product.name} has been added to your cart`)
  } catch (error) {
    console.error("Error adding to cart:", error)
    setError("Failed to add item to cart")
    toast.error("Failed to add item to cart")
  }
}

