import { type NextRequest } from 'next/server';
import { register } from '~/server/controllers/userController';

export async function POST(req: NextRequest): Promise<Response> {
  const body = await req.json() as { email: string; password: string; username: string };
  return await register(body);
}