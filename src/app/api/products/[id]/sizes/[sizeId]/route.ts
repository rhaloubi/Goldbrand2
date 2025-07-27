import { type NextRequest } from 'next/server';
import { deleteSize } from '~/server/controllers/productController';

export async function DELETE(req: NextRequest, { params }: { params: { sizeId: string } }) {
  const headers = { authorization: req.headers.get('authorization') };
  return await deleteSize(params.sizeId, headers);
}