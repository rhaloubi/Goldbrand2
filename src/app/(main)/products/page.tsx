import type { Product } from '../../../types/product';
import ProductClient from '../../../components/product/ProductClient';
import { Suspense } from 'react';
import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our collection of products. Find the perfect item for you.',
}

async function getProducts() {
  try {

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }
    
    const jsonResponse = await response.json();
    return jsonResponse.data || [];
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
}

export default async function AllProductsPage() {
  const initialProducts = await getProducts();

  return (
    <div className="w-screen bg-black min-h-screen">
      <div className="row-title text-center text-white pt-10 pb-8">
        <h2 className="text-4xl md:text-[65px] text-white mt-8 md:mt-[50px] font-bold">PRODUCTS PAGE :</h2>
      </div>
      <Suspense fallback={<div className="text-white text-center py-8">Loading products...</div>}>
        <ProductClient initialProducts={initialProducts} />
      </Suspense>
    </div>
  );
}
