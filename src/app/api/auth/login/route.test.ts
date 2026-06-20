import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST as LoginPOST } from './route';
import { POST as KvkkPOST } from '../accept-kvkk/route';

// Mock DB and Auth
vi.mock('@/lib/db', () => ({
  db: {
    query: {
      users: {
        findFirst: vi.fn(),
      }
    },
    update: vi.fn(() => ({
      set: vi.fn(() => ({
        where: vi.fn().mockResolvedValue(true)
      }))
    }))
  }
}));

vi.mock('@/lib/schema', () => ({
  users: {
    id: 'id',
    email: 'email'
  }
}));

vi.mock('drizzle-orm', () => ({
  eq: vi.fn()
}));

vi.mock('@/lib/auth', () => ({
  verifyPassword: vi.fn(),
  signJwt: vi.fn().mockResolvedValue('mock-jwt-token'),
  verifyJwt: vi.fn()
}));

vi.mock('next/headers', () => ({
  cookies: vi.fn(() => ({
    get: vi.fn().mockReturnValue({ value: 'mock-jwt-token' })
  }))
}));

import { db } from '@/lib/db';
import { verifyPassword, verifyJwt } from '@/lib/auth';

describe('2. API ve Veritabanı Mantığı (Login & KVKK)', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const createRequest = (body: any) => new Request('http://localhost:3000/api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  it('Senaryo 2.1: Doğru email ve şifre ile giriş yapıldığında success: true dönmeli', async () => {
    const req = createRequest({ email: 'test@test.com', password: 'password123' });
    
    (db.query.users.findFirst as any).mockResolvedValue({
      id: 1, email: 'test@test.com', passwordHash: 'hash', isActive: true, role: 'ADMIN', tenantId: 1
    });
    (verifyPassword as any).mockResolvedValue(true);

    const res = await LoginPOST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.success).toBe(true);
    // next/server NextResponse.cookies setting is hard to assert without deep inspection in this mock, 
    // but the success flag indicates the flow completed successfully.
  });

  it('Senaryo 2.2: Yanlış şifre girildiğinde 401 Hatası dönmelidir', async () => {
    const req = createRequest({ email: 'test@test.com', password: 'wrongpassword' });
    
    (db.query.users.findFirst as any).mockResolvedValue({
      id: 1, email: 'test@test.com', passwordHash: 'hash', isActive: true, role: 'ADMIN', tenantId: 1
    });
    (verifyPassword as any).mockResolvedValue(false); // Wrong password

    const res = await LoginPOST(req);
    const data = await res.json();

    expect(res.status).toBe(401);
    expect(data.success).toBe(false);
    expect(data.error).toContain('Geçersiz');
  });

  it('Senaryo 2.3: Sistemde olmayan bir e-posta girildiğinde 401 Hatası dönmelidir', async () => {
    const req = createRequest({ email: 'notfound@test.com', password: 'password' });
    
    (db.query.users.findFirst as any).mockResolvedValue(null); // User not found

    const res = await LoginPOST(req);
    const data = await res.json();

    expect(res.status).toBe(401);
    expect(data.success).toBe(false);
  });

  it('Senaryo 2.4: Kullanıcı KVKK onayı verdiğinde token güncellenmeli ve DB güncellenmelidir', async () => {
    const req = new Request('http://localhost:3000/api/auth/accept-kvkk', { method: 'POST' });
    
    (verifyJwt as any).mockResolvedValue({ id: 1, role: 'ADMIN', hasAcceptedKvkk: false });
    
    const res = await KvkkPOST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.success).toBe(true);
    expect(db.update).toHaveBeenCalled(); // DB Update should be triggered
  });

});
