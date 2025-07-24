import { type NextRequest } from 'next/server';
import { changePassword } from '~/server/controllers/adminController';

export async function POST(req: NextRequest) {
  const body = await req.json() as { currentPassword: string; newPassword: string };
  const headers = { authorization: req.headers.get('authorization') };
  return await changePassword(body, { authorization: headers.authorization ?? undefined });
}