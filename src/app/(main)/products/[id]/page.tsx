import React from 'react'
import ProductList from '~/components/product/product-list'
import { type Metadata } from 'next'

async function fetchProduct(id: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`)
  const data = await response.json()
  return data.data
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = await fetchProduct(params.id)
  return {
    title: `${product.name} `,
    description: `Shop ${product.name} for ${product.gender} at Gold Brand. ${product.details}`,
    openGraph: {
      title: `${product.name} - Gold Brand`,
      description: `Shop ${product.name} for ${product.gender} at Gold Brand. ${product.details}`,
      images: [product.images[0]?.image_url],
    },
  }
}

export default function ProductPage() {
  return (
    <ProductList />
  )
}
