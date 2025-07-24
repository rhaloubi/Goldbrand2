import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function comparePasswords(plain: string, hashed: string) {
  return bcrypt.compare(plain, hashed);
}

export function generateToken(user: { id: string }) {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: '12h' });
}

export function verifyToken(token: string) {
  return jwt.verify(token, process.env.JWT_SECRET!);
}

export function extractTokenFromHeader(authHeader?: string) {
  return authHeader?.replace('Bearer ', '') ?? '';
}