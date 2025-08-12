import { type NextRequest } from 'next/server';
import { getWishlistCount } from '~/server/controllers/wishlistController';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  return getWishlistCount(authHeader);
}