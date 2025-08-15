import ProductClient from '../../../components/product/ProductClient';
import { Suspense } from 'react';
import { type Metadata } from 'next'
import { fetchProducts } from "~/lib/fetchProducts"; // Adjust path if needed

// Replace the getProducts function
export const metadata: Metadata = {
  title: 'Products',
  description: 'Browse our collection of products. Find the perfect item for you.',
}

async function getProducts() {
  return await fetchProducts();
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
