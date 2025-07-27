import { type NextRequest } from 'next/server';
import { addSize } from '~/server/controllers/productController';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const body = await req.json() as { size: string; size_type: 'ALPHA' | 'NUMERIC' };
  const headers = { authorization: req.headers.get('authorization') };
  const resolvedParams = await params;
  return await addSize(resolvedParams.id, body, headers);
}