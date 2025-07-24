import { type NextRequest } from 'next/server';
import { deleteProduct, getProduct, updateProduct } from '~/server/controllers/productController';

export async function GET(req: NextRequest, { params }: { params: { id: string } }): Promise<Response> {
  return await getProduct(params.id);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }): Promise<Response> {
  const body: unknown = await req.json();
  const headers = { authorization: req.headers.get('authorization') };
  return await updateProduct(params.id, body, { authorization: headers.authorization ?? undefined });
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }): Promise<Response> {
  const headers = { authorization: req.headers.get('authorization') };
  return await deleteProduct(params.id, { authorization: headers.authorization ?? undefined });
}