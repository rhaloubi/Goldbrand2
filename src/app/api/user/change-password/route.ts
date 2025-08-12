import { changePassword } from '~/server/controllers/userController';
import { type NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const authHeader = request.headers.get('authorization');
  
  return changePassword(body, authHeader);
}
