import { verifyUser } from '~/server/controllers/userController';
import { type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  return verifyUser(request.headers);
}