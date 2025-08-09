import { type NextRequest } from 'next/server';
import { addToWishlist } from '~/server/controllers/wishlistController';

export async function POST(request: NextRequest, { params }: { params: { productId: string } }) {
  return addToWishlist(params.productId, request.headers);
}