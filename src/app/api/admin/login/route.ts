import { type NextRequest } from 'next/server';
import { login } from '~/server/controllers/adminController';

export async function POST(req: NextRequest) : Promise<Response> {
  const body = await req.json() as { email: string; password: string };
  return await login(body);
}