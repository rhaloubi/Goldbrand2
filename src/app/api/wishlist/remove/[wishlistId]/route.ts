import { type NextRequest } from 'next/server';
import { removeFromWishlist } from '~/server/controllers/wishlistController';

export async function DELETE(request: NextRequest, { params }: { params: { wishlistId: string } }) {
  const authHeader = request.headers.get('authorization');
  return removeFromWishlist(params.wishlistId, authHeader);
}
