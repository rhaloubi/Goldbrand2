export interface Product {
  id: string
  name: string
  price: number
  markname: string
  category: string
  sizes: { size: string; size_type: "ALPHA" | "NUMERIC" }[]
  gender: string
  created_at: string
  images: Array<{
    image_url: string
  }>
  logo?: string
}

export interface Filters {
  brands: string[]
  types: string[]
  sizes: string[]
  genders: string[]
  priceRange: [number, number]
}

export interface SelectedFilters {
  brands: string[]
  types: string[]
  sizes: string[]
  genders: string[]
}

// Update Filters and SelectedFilters if needed, but they remain similar
