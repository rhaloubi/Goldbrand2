import { type NextRequest } from 'next/server';
import { deleteProduct, getProduct, updateProduct } from '~/server/controllers/productController';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }): Promise<Response> {
  const resolvedParams = await params;
  return await getProduct(resolvedParams.id);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }): Promise<Response> {
  const resolvedParams = await params;
  const formData = await req.formData();
  const body: Record<string, any> = {};

  // Extract fields
  for (const [key, value] of formData.entries()) {
    if (key !== 'images') {
      body[key] = value;
    }
  }

  // Handle images if provided
  const images = formData.getAll('images');
  if (images.length > 0) {
    body.images = [];
    for (const image of images) {
      if (image instanceof File) {
        const buffer = await image.arrayBuffer();
        const base64 = Buffer.from(buffer).toString('base64');
        const mimeType = image.type;
        body.images.push(`data:${mimeType};base64,${base64}`);
      }
    }
  }

  // Convert numeric fields
  if (body.price) body.price = parseFloat(body.price);
  if (body.cost_price) body.cost_price = parseFloat(body.cost_price);
  if (body.discount) body.discount = parseFloat(body.discount);
  if (body.quantity) body.quantity = parseInt(body.quantity);

  const headers = { authorization: req.headers.get('authorization') };
  return await updateProduct(resolvedParams.id, body, { authorization: headers.authorization ?? undefined });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }): Promise<Response> {
  const resolvedParams = await params;
  const headers = { authorization: req.headers.get('authorization') };
  return await deleteProduct(resolvedParams.id, { authorization: headers.authorization ?? undefined });
}