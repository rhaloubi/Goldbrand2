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

    const { name, price, cost_price, category, markname, stock_status, discount, gender, quantity, images } = 
      body as { 
        // size removed
        name: string; price: number; cost_price: number; size: string; 
        category: string; markname: string; stock_status: string; 
        discount: number; gender: string; quantity: number;
        images: string[];
      };

    const product = await db.product.create({
      data: {
        name, price, cost_price, category, markname,
        stock_status, discount, gender, quantity // size removed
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

    const { name, price, cost_price, category, markname, stock_status, discount, gender, quantity, images } = 
      body as { 
        // size removed
        name: string; price: number; cost_price: number; size: string; 
        category: string; markname: string; stock_status: string; 
        discount: number; gender: string; quantity: number;
        images?: string[];
      };

    const product = await db.product.update({
      where: { id: productId },
      data: {
        name, price, cost_price, category, markname,
        stock_status, discount, gender, quantity // size removed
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
        images: true,
        sizes: true // Added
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
        images: true,
        sizes: true // Added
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
//add image
export const addImages = async (id: string, files: Express.Multer.File[]) => {
  try {
    const imagePromises = files.map(async (file) => {
      const base64 = file.buffer.toString('base64');
      const dataUri = `data:${file.mimetype};base64,${base64}`;
      const imageUrl = await uploadImage(dataUri);
      return db.image.create({
        data: {
          product_id: id,
          image_url: imageUrl,
        },
      });
    });

    const images = await Promise.all(imagePromises);
    return NextResponse.json({ success: true, data: images }, { status: 201 });
  } catch (error) {
    console.error('Add images error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to add images', 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }, 
      { status: 500 }
    );
  }
};

// Delete product image
export const deleteImage = async (productId: string, imageId: string) => {
  try {
    const image = await db.image.findFirst({
      where: {
        id: imageId,
        product_id: productId
      }
    });

    if (!image) {
      return NextResponse.json(
        { success: false, message: 'Image not found' },
        { status: 404 }
      );
    }

    // Extract public ID from Cloudinary URL
    const publicId = image.image_url.split('/').pop()?.split('.')[0];
    if (publicId) {
      await deleteImage(publicId);  // Call the utility function
    }

    await db.image.delete({
      where: { id: imageId }
    });

    return NextResponse.json(
      { success: true, message: 'Image deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete image error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to delete image', 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }, 
      { status: 500 }
    );
  }
};

// New function: addSize
export const addSize = async (productId: string, body: { size: string; size_type: 'ALPHA' | 'NUMERIC' }, headers: { authorization?: string }) => {
  try {
    if (!await verifyAdmin(headers)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    const { size, size_type } = body;
    const newSize = await db.size.create({
      data: {
        size,
        size_type,  
        productId
      }
    });
    return NextResponse.json({ success: true, data: newSize }, { status: 201 });
  } catch (error) {
    console.error('Add size error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
};

// New function: deleteSize
export const deleteSize = async (sizeId: string, headers: { authorization?: string }) => {
  try {
    if (!await verifyAdmin(headers)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    await db.size.delete({
      where: { id: sizeId }
    });
    return NextResponse.json({ success: true, message: 'Size deleted' }, { status: 200 });
  } catch (error) {
    console.error('Delete size error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
};