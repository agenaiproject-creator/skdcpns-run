import { describe, expect, it } from 'vitest';
import { generateTemporaryPassword, hashPassword, verifyPassword } from './password';

describe('generateTemporaryPassword', () => {
  it('format XXXX-XXXX-XXXX tanpa karakter yang mirip', () => {
    for (let i = 0; i < 200; i++) {
      const p = generateTemporaryPassword();
      expect(p).toMatch(/^[A-HJ-NP-Za-km-np-z2-9]{4}-[A-HJ-NP-Za-km-np-z2-9]{4}-[A-HJ-NP-Za-km-np-z2-9]{4}$/);
      expect(p).not.toMatch(/[0O1lI]/);
    }
  });
  it('acak (tidak berulang) dan memenuhi panjang minimal login', () => {
    const set = new Set(Array.from({ length: 500 }, () => generateTemporaryPassword()));
    expect(set.size).toBe(500);
    expect(generateTemporaryPassword().length).toBeGreaterThanOrEqual(6);
  });
  it('bisa dipakai login setelah di-hash', async () => {
    const p = generateTemporaryPassword();
    const hash = await hashPassword(p);
    expect(await verifyPassword(p, hash)).toBe(true);
    expect(await verifyPassword(p.toLowerCase() === p ? `${p}x` : p.toLowerCase(), hash)).toBe(false);
  });
});
