import { type NextRequest } from 'next/server';
import { verifyAdmin } from '~/server/controllers/adminController';

export async function GET(req: NextRequest) : Promise<Response> {
  const headers = { authorization: req.headers.get('authorization') };
  return await verifyAdmin({ authorization: headers.authorization ?? undefined });
}