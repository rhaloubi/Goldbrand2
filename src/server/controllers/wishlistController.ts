import { db } from '../db';
import { NextResponse } from 'next/server';
import { verifyToken, extractTokenFromHeader } from '../utils/auth';


// Create wishlist item
export const addToWishlist = async (productId: string, authHeader: string) => {
  try {
     const token = extractTokenFromHeader(authHeader);
    const decoded = verifyToken(token) as { id: string };
    if (!decoded.id) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Check if product exists
    const product = await db.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }

    // Check if item already exists in wishlist
    const existingItem = await db.wishlist.findFirst({
      where: {
        user_id: decoded.id,
        product_id: productId
      }
    });

    if (existingItem) {
      return NextResponse.json(
        { success: false, message: 'Product already in wishlist' },
        { status: 400 }
      );
    }

    // Create wishlist item
    const wishlistItem = await db.wishlist.create({
      data: {
        user_id: decoded.id,
        product_id: productId
      },
      include: {
        product: {
          include: {
            images: true,
            sizes: true
          }
        }
      }
    });

    return NextResponse.json(
      { success: true, message: 'Product added to wishlist', data: wishlistItem },
      { status: 201 }
    );
  } catch (error) {
    console.error('Add to wishlist error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
};

// Remove from wishlist
export const removeFromWishlist = async (wishlistId: string, authHeader: string) => {
  try {
    const token = extractTokenFromHeader(authHeader);
    const decoded = verifyToken(token) as { id: string };
    if (!decoded.id) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Check if wishlist item exists and belongs to user
    const wishlistItem = await db.wishlist.findFirst({
      where: {
        id: wishlistId,
        user_id: decoded.id 
      }
    });

    if (!wishlistItem) {
      return NextResponse.json(
        { success: false, message: 'Wishlist item not found' },
        { status: 404 }
      );
    }

    // Delete wishlist item
    await db.wishlist.delete({
      where: { id: wishlistId }
    });

    return NextResponse.json(
      { success: true, message: 'Product removed from wishlist' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
};

// Get user's wishlist
export const getWishlist = async (authHeader: string) => {
  try {
    const token = extractTokenFromHeader(authHeader);
    const decoded = verifyToken(token) as { id: string };
    if (!decoded.id) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const wishlist = await db.wishlist.findMany({
      where: { user_id: decoded.id },
      include: {
        product: {
          include: {
            images: true,
            sizes: true
          }
        }
      }
    });

    return NextResponse.json({ success: true, data: wishlist }, { status: 200 });
  } catch (error) {
    console.error('Get wishlist error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
};

// Get wishlist count
export const getWishlistCount = async (authHeader: string) => {
  try {
    const token = extractTokenFromHeader(authHeader);
    const decoded = verifyToken(token) as { id: string };
    if (!decoded.id) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const count = await db.wishlist.count({
      where: { user_id: decoded.id }
    });

    return NextResponse.json({ success: true, data: { count } }, { status: 200 });
  } catch (error) {
    console.error('Get wishlist count error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
};