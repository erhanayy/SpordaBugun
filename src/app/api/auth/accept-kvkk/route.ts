import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { users } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { verifyJwt, signJwt } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const token = cookies().get('spordabugun_session')?.value;
    if (!token) return NextResponse.json({ success: false }, { status: 401 });

    const payload = await verifyJwt(token);
    if (!payload) return NextResponse.json({ success: false }, { status: 401 });

    // Update DB
    await db.update(users)
      .set({ hasAcceptedKvkk: true, kvkkAcceptedAt: new Date() })
      .where(eq(users.id, payload.id));

    // Update JWT
    const newToken = await signJwt({
      ...payload,
      hasAcceptedKvkk: true,
    });

    const response = NextResponse.json({ success: true });
    response.cookies.set({
      name: 'spordabugun_session',
      value: newToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Sunucu hatası' }, { status: 500 });
  }
}
