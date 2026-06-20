import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { users } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { verifyPassword, signJwt } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Email ve şifre zorunludur' }, { status: 400 });
    }

    const userRecord = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!userRecord || !userRecord.isActive) {
      return NextResponse.json({ success: false, error: 'Geçersiz email veya şifre' }, { status: 401 });
    }

    const isValid = await verifyPassword(password, userRecord.passwordHash);

    if (!isValid) {
      return NextResponse.json({ success: false, error: 'Geçersiz email veya şifre' }, { status: 401 });
    }

    const token = await signJwt({
      id: userRecord.id,
      tenantId: userRecord.tenantId,
      role: userRecord.role,
      hasAcceptedKvkk: userRecord.hasAcceptedKvkk,
    });

    const response = NextResponse.json({ success: true });
    response.cookies.set({
      name: 'spordabugun_session',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ success: false, error: 'Sunucu hatası' }, { status: 500 });
  }
}
