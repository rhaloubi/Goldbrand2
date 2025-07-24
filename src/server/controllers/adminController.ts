import { type NextApiRequest, type NextApiResponse } from 'next';
import { db } from '../db';
import { comparePasswords, generateToken, hashPassword, verifyToken, extractTokenFromHeader } from '../utils/auth';
import { NextResponse } from 'next/server';

export const register = async (body: unknown) => {
  try {
    const { username, email, password } = body as { username: string; email: string; password: string };

    if (!username || !email || !password) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    const existingUser = await db.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (existingUser) {
      return NextResponse.json({ success: false, message: 'User with this email or username already exists' }, { status: 400 });
    }

    const hashedPassword : string = await hashPassword(password);
    const user = await db.user.create({
      data: { username, email, password: hashedPassword, is_admin: true },
      select: { id: true, username: true, email: true, is_admin: true },
    });

    return NextResponse.json({ success: true, message: 'Admin registered successfully', data: user }, { status: 201 });
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};

export const login = async (body: unknown) => {
  try {
    const { email, password } = body as { email: string; password: string };

    if (!email || !password) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    const user = await db.user.findUnique({ where: { email } });

    if (!user || !user.is_admin) {
      return NextResponse.json({ success: false, message: 'Invalid credentials or not an admin' }, { status: 401 });
    }

    const isValidPassword = await comparePasswords(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
    }

    const token = generateToken(user);

    return NextResponse.json({ success: true, message: 'Login successful', data: { id: user.id, username: user.username, email: user.email, token } }, { status: 200 });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};

export const verifyAdmin = async (headers: { authorization?: string }) => {
  try {
    const token = extractTokenFromHeader(headers.authorization);
    const decoded = verifyToken(token) as { id: string };

    const user = await db.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, username: true, email: true, is_admin: true },
    });

    if (!user || !user.is_admin) {
      return NextResponse.json({ success: false, message: 'Invalid token or not an admin' }, { status: 401 });
    }

    return NextResponse.json({ success: true, message: 'Token is valid', data: user }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Invalid token', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 401 });
  }
};

export const changePassword = async (body: any, headers: { authorization?: string }) => {
  try {
    const token = extractTokenFromHeader(headers.authorization);
    const decoded = verifyToken(token) as { id: string };
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    const user = await db.user.findUnique({ where: { id: decoded.id } });

    if (!user || !user.is_admin) {
      return NextResponse.json({ success: false, message: 'Invalid token or not an admin' }, { status: 401 });
    }

    const isValidPassword = await comparePasswords(currentPassword, user.password);
    if (!isValidPassword) {
      return NextResponse.json({ success: false, message: 'Current password is incorrect' }, { status: 401 });
    }

    const hashedPassword = await hashPassword(newPassword);
    await db.user.update({ where: { id: decoded.id }, data: { password: hashedPassword } });

    return NextResponse.json({ success: true, message: 'Password updated successfully' }, { status: 200 });
  } catch (error) {
    console.error('Change password error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
};