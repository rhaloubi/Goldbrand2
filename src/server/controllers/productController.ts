import { db } from '../db';
import { NextResponse } from 'next/server';
import { uploadImage } from '../utils/cloudinary';
import { verifyToken, extractTokenFromHeader } from '../utils/auth';

const verifyAdmin = async (headers: { authorization?: string }) => {
  try {
    const token = extractTokenFromHeader(headers.authorization);
    const decoded = verifyToken(token) as { id: string };
    const user = await db.user.findUnique({
      where: { id: decoded.id },
      select: { is_admin: true },
    });
    return user?.is_admin ?? false;
  } catch {
    return false;
  }
};

export const createProduct = async (body: unknown, headers: { authorization?: string }) => {
  try {
    if (!await verifyAdmin(headers)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { name, price, cost_price, size, category, markname, stock_status, discount, gender, quantity, images } = 
      body as { 
        name: string; price: number; cost_price: number; size: string; 
        category: string; markname: string; stock_status: string; 
        discount: number; gender: string; quantity: number;
        images: string[];
      };

    const product = await db.product.create({
      data: {
        name, price, cost_price, size, category, markname,
        stock_status, discount, gender, quantity
      },
    });

    // Upload images to Cloudinary and create Image records
    const imagePromises = images.map(async (imageBase64) => {
      const imageUrl = await uploadImage(imageBase64);
      return db.image.create({
        data: {
          product_id: product.id,
          image_url: imageUrl,
        },
      });
    });

    await Promise.all(imagePromises);

    return NextResponse.json({ success: true, message: 'Product created successfully', data: product }, { status: 201 });
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};

export const updateProduct = async (productId: string, body: unknown, headers: { authorization?: string }) => {
  try {
    if (!await verifyAdmin(headers)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { name, price, cost_price, size, category, markname, stock_status, discount, gender, quantity, images } = 
      body as { 
        name: string; price: number; cost_price: number; size: string; 
        category: string; markname: string; stock_status: string; 
        discount: number; gender: string; quantity: number;
        images?: string[];
      };

    const product = await db.product.update({
      where: { id: productId },
      data: {
        name, price, cost_price, size, category, markname,
        stock_status, discount, gender, quantity
      },
    });

    if (images) {
      // Delete existing images
      await db.image.deleteMany({
        where: { product_id: productId },
      });

      // Upload new images
      const imagePromises = images.map(async (imageBase64) => {
        const imageUrl = await uploadImage(imageBase64);
        return db.image.create({
          data: {
            product_id: productId,
            image_url: imageUrl,
          },
        });
      });

      await Promise.all(imagePromises);
    }

    return NextResponse.json({ success: true, message: 'Product updated successfully', data: product }, { status: 200 });
  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};

export const deleteProduct = async (productId: string, headers: { authorization?: string }) => {
  try {
    if (!await verifyAdmin(headers)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    await db.product.delete({
      where: { id: productId },
    });

    return NextResponse.json({ success: true, message: 'Product deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};

export const getProducts = async () => {
  try {
    const products = await db.product.findMany({
      include: {
        images: true
      }
    });
    return NextResponse.json({ success: true, data: products }, { status: 200 });
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};

export const getProduct = async (productId: string) => {
  try {
    const product = await db.product.findUnique({
      where: { id: productId },
      include: {
        images: true
      }
    });

    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: product }, { status: 200 });
  } catch (error) {
    console.error('Get product error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};