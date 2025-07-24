import { type NextRequest } from 'next/server';
import { createProduct, getProducts } from '~/server/controllers/productController';

export async function POST(req: NextRequest): Promise<Response> {
  const body: unknown = await req.json();
  const headers = { authorization: req.headers.get('authorization') };
  return await createProduct(body, { authorization: headers.authorization ?? undefined });
}

export async function GET(): Promise<Response> {
  return await getProducts();
}