import { getWishlist } from '~/server/controllers/wishlistController';

export async function GET(req: Request): Promise<Response> {
    const authHeader = req.headers.get('Authorization' );
  return await getWishlist(authHeader);
}
