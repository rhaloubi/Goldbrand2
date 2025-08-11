import { verifyUser } from '~/server/controllers/userController';
import { type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  return verifyUser({ authorization: authHeader });
}