import { db } from '../db';
import { comparePasswords, generateToken, hashPassword } from '../utils/auth';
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

    const hashedPassword = await hashPassword(password);
    const user = await db.user.create({
      data: { username, email, password: hashedPassword, is_admin: false },
      select: { id: true, username: true, email: true },
    });

    return NextResponse.json({ success: true, message: 'User registered successfully', data: user }, { status: 201 });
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

    if (!user) {
      return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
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