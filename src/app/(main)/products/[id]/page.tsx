import React from 'react';
import ProductList from '~/components/product/product-list';
import { type Metadata } from 'next';

async function fetchProduct(id: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  const data = await response.json();
  return data.data;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const product = await fetchProduct(resolvedParams.id);
    return {
      title: `${product.name} `,
      description: `Shop ${product.name} for ${product.gender} at Gold Brand. ${product?.details}`,
      openGraph: {
        title: `${product.name} - Gold Brand`,
        description: `Shop ${product.name} for ${product.gender} at Gold Brand. ${product?.details}`,
        images: [product.images[0]?.image_url],
      },
    };
  } catch (error) {
    return {
      title: 'Product Not Found',
      description: 'The requested product could not be found.',
    };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  let product = null;
  let error = null;

  try {
    product = await fetchProduct(resolvedParams.id);
  } catch (err) {
    error = 'Failed to load product details';
  }

  return <ProductList initialProduct={product} initialError={error} productId={resolvedParams.id} />;
}
