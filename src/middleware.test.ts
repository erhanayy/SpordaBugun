import { describe, it, expect, vi, beforeEach } from 'vitest';
import { middleware } from './middleware';
import { NextRequest } from 'next/server';

// Mock dependencies
vi.mock('./lib/auth', () => ({
  verifyJwt: vi.fn(),
}));

import { verifyJwt } from './lib/auth';

describe('3. Middleware ve Yönlendirme Kuralları (İzolasyon)', () => {
  
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const createMockRequest = (pathname: string, tokenValue?: string) => {
    const req = new NextRequest(`http://localhost:3000${pathname}`);
    if (tokenValue) {
      req.cookies.set('spordabugun_session', tokenValue);
    }
    return req;
  };

  it('Senaryo 3.1: Token olmayan kullanıcı korumalı bir rotaya erişmek istediğinde /login yönlendirilmelidir', async () => {
    const req = createMockRequest('/dashboard');
    (verifyJwt as any).mockResolvedValue(null);

    const res = await middleware(req);
    
    expect(res.status).toBe(307); // NextResponse.redirect defaults to 307
    expect(res.headers.get('location')).toContain('/login');
  });

  it('Senaryo 3.2: Token olan kullanıcı public bir rotaya (örn. /login) erişmek istediğinde /dashboard yönlendirilmelidir', async () => {
    const req = createMockRequest('/login', 'valid-token');
    (verifyJwt as any).mockResolvedValue({ id: 1, role: 'ADMIN', hasAcceptedKvkk: true });

    const res = await middleware(req);
    
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toContain('/dashboard');
  });

  it('Senaryo 3.3: Token olan fakat hasAcceptedKvkk değeri false olan kullanıcı /dashboard erişmek istediğinde /kvkk-onay sayfasına yönlendirilmelidir', async () => {
    const req = createMockRequest('/dashboard', 'valid-token');
    (verifyJwt as any).mockResolvedValue({ id: 1, role: 'ADMIN', hasAcceptedKvkk: false });

    const res = await middleware(req);
    
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toContain('/kvkk-onay');
  });
  
  it('Senaryo 3.4: hasAcceptedKvkk değeri false olan kullanıcı /kvkk-onay sayfasında iken yönlendirme yapılmamalıdır', async () => {
    const req = createMockRequest('/kvkk-onay', 'valid-token');
    (verifyJwt as any).mockResolvedValue({ id: 1, role: 'ADMIN', hasAcceptedKvkk: false });

    const res = await middleware(req);
    
    // It should call NextResponse.next(), which returns a 200 response or undefined depending on internals,
    // but in Next.js test mock, typically we check if location header is not set.
    expect(res.headers.get('location')).toBeNull();
  });
});
