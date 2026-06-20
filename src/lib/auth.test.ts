import { describe, it, expect } from 'vitest';
import { hashPassword, verifyPassword, signJwt, verifyJwt } from './auth';

describe('1. Authentication ve Güvenlik (Auth) Testleri', () => {
  it('Senaryo 1.1: Şifreler doğru bir şekilde hash\'lenmeli ve doğrulanabilmelidir', async () => {
    const password = 'mySecretPassword123';
    const hash = await hashPassword(password);
    
    expect(hash).not.toBe(password);
    
    const isValid = await verifyPassword(password, hash);
    expect(isValid).toBe(true);
    
    const isInvalid = await verifyPassword('wrongPassword', hash);
    expect(isInvalid).toBe(false);
  });

  it('Senaryo 1.2: JWT payload ile başarılı bir şekilde oluşturulabilmelidir', async () => {
    const payload = { id: 1, tenantId: 2, role: 'ADMIN', hasAcceptedKvkk: false };
    const token = await signJwt(payload);
    
    expect(token).toBeDefined();
    expect(typeof token).toBe('string');
    expect(token.split('.').length).toBe(3); // JWT has 3 parts (header, payload, signature)
  });

  it('Senaryo 1.3: Geçerli bir JWT başarılı bir şekilde verify edilebilmeli ve payload\'ı okuyabilmelidir', async () => {
    const originalPayload = { id: 1, tenantId: 2, role: 'ADMIN', hasAcceptedKvkk: false };
    const token = await signJwt(originalPayload);
    
    const decoded = await verifyJwt(token);
    
    expect(decoded).not.toBeNull();
    expect(decoded?.id).toBe(originalPayload.id);
    expect(decoded?.role).toBe(originalPayload.role);
    expect(decoded?.tenantId).toBe(originalPayload.tenantId);
    expect(decoded?.hasAcceptedKvkk).toBe(originalPayload.hasAcceptedKvkk);
  });

  it('Senaryo 1.4: Geçersiz, hatalı veya süresi geçmiş bir JWT verify edildiğinde null dönmelidir', async () => {
    const invalidToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalidPayload.invalidSignature';
    
    const decoded = await verifyJwt(invalidToken);
    
    expect(decoded).toBeNull();
  });
});
