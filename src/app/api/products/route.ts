import { type NextRequest } from 'next/server';
import { createProduct, getProducts } from '~/server/controllers/productController';

export async function POST(req: NextRequest): Promise<Response> {
  const formData = await req.formData();
  const body: Record<string, any> = {};

  // Extract fields
  for (const [key, value] of formData.entries()) {
    if (key !== 'images') {
      body[key] = value;
    }
  }

  // Handle images
  body.images = [];
  const images = formData.getAll('images');
  for (const image of images) {
    if (image instanceof File) {
      const buffer = await image.arrayBuffer();
      const base64 = Buffer.from(buffer).toString('base64');
      const mimeType = image.type;
      body.images.push(`data:${mimeType};base64,${base64}`);
    }
  }

  // Convert numeric fields
  body.price = parseFloat(body.price);
  body.cost_price = parseFloat(body.cost_price);
  body.discount = parseFloat(body.discount);
  body.quantity = parseInt(body.quantity);

  const headers = { authorization: req.headers.get('authorization') };
  return await createProduct(body, { authorization: headers.authorization ?? undefined });
}

export async function GET(): Promise<Response> {
  return await getProducts();
}