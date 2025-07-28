import type { Product } from '../../../types/product';
import ProductClient from '../../../components/product/ProductClient';

async function getProducts() {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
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
      {/* Header */}
      <div className="row-title text-center text-white pt-10 pb-8">
        <h2 className="text-4xl md:text-[65px] text-white mt-8 md:mt-[50px] font-bold">PRODUCTS PAGE :</h2>
      </div>
      <ProductClient initialProducts={initialProducts} />
      {/* Footer */}
    </div>
  );
}
