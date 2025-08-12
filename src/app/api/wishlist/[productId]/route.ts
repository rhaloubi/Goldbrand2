import { type NextRequest } from 'next/server';
import { addToWishlist } from '~/server/controllers/wishlistController';

export async function POST(request: NextRequest, { params }: { params: { productId: string } }) {
  const authHeader = request.headers.get('authorization');
  return addToWishlist(params.productId, authHeader);
}
