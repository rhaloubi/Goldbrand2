import { type NextRequest } from 'next/server';
import { removeFromWishlist } from '~/server/controllers/wishlistController';

export async function DELETE(request: NextRequest, { params }: { params: { wishlistId: string } }) {
  return removeFromWishlist(params.wishlistId, request.headers);
}