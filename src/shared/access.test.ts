import { describe, expect, it } from 'vitest';
import {
  CODE_ALPHABET,
  computeNewExpiry,
  daysRemaining,
  generateActivationCode,
  isoToWibDate,
  normalizeActivationCode,
  normalizeDurationRule,
  resolveAccessStatus,
  untilDateToIso,
} from './access';

const NOW = new Date('2026-12-03T10:00:00.000Z');
const plusDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000).toISOString();

describe('normalizeDurationRule', () => {
  it('accepts forever, days and until', () => {
    expect(normalizeDurationRule({ mode: 'forever' })).toEqual({ rule: { mode: 'forever', days: null, until: null } });
    expect(normalizeDurationRule({ mode: 'days', days: '30' })).toEqual({ rule: { mode: 'days', days: 30, until: null } });
    expect(normalizeDurationRule({ mode: 'until', until: '2027-01-31' })).toEqual({
      rule: { mode: 'until', days: null, until: '2027-01-31T16:59:59.000Z' },
    });
  });

  it('rejects invalid input', () => {
    expect(normalizeDurationRule({ mode: 'days', days: 0 })).toHaveProperty('error');
    expect(normalizeDurationRule({ mode: 'days', days: 'abc' })).toHaveProperty('error');
    expect(normalizeDurationRule({ mode: 'until', until: 'besok' })).toHaveProperty('error');
    expect(normalizeDurationRule({ mode: 'weekly' })).toHaveProperty('error');
  });
});

describe('WIB date helpers', () => {
  it('round-trips an end-of-day WIB date', () => {
    const iso = untilDateToIso('2027-01-31');
    expect(iso).toBe('2027-01-31T16:59:59.000Z');
    expect(isoToWibDate(iso)).toBe('2027-01-31');
  });
});

describe('computeNewExpiry', () => {
  const none = { exists: false, expiresAt: null };

  it('starts counting from now for new access', () => {
    expect(computeNewExpiry({ mode: 'days', days: 30 }, none, NOW)).toBe(plusDays(NOW, 30));
    expect(computeNewExpiry({ mode: 'forever' }, none, NOW)).toBeNull();
  });

  it('extends from the current expiry when access is still active', () => {
    const current = { exists: true, expiresAt: plusDays(NOW, 10) };
    expect(computeNewExpiry({ mode: 'days', days: 30 }, current, NOW)).toBe(plusDays(NOW, 40));
  });

  it('restarts from now when access already expired', () => {
    const current = { exists: true, expiresAt: plusDays(NOW, -5) };
    expect(computeNewExpiry({ mode: 'days', days: 7 }, current, NOW)).toBe(plusDays(NOW, 7));
  });

  it('never shortens access', () => {
    expect(computeNewExpiry({ mode: 'days', days: 7 }, { exists: true, expiresAt: null }, NOW)).toBeNull();
    const later = plusDays(NOW, 100);
    expect(computeNewExpiry({ mode: 'until', until: plusDays(NOW, 20) }, { exists: true, expiresAt: later }, NOW)).toBe(
      later
    );
  });
});

describe('resolveAccessStatus', () => {
  it('maps free, locked, active and expired', () => {
    expect(resolveAccessStatus('free', { exists: false, expiresAt: null }, NOW)).toBe('free');
    expect(resolveAccessStatus('paid', { exists: false, expiresAt: null }, NOW)).toBe('locked');
    expect(resolveAccessStatus('paid', { exists: true, expiresAt: null }, NOW)).toBe('active');
    expect(resolveAccessStatus('paid', { exists: true, expiresAt: plusDays(NOW, 1) }, NOW)).toBe('active');
    expect(resolveAccessStatus('paid', { exists: true, expiresAt: plusDays(NOW, -1) }, NOW)).toBe('expired');
  });
});

describe('activation codes', () => {
  const realRandom = (n: number) => crypto.getRandomValues(new Uint8Array(n));

  it('generates XXXX-XXXX-XXXX codes from the unambiguous alphabet', () => {
    const codes = new Set(Array.from({ length: 200 }, () => generateActivationCode(realRandom)));
    expect(codes.size).toBe(200);
    for (const code of codes) {
      expect(code).toMatch(/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
      for (const ch of code.replace(/-/g, '')) expect(CODE_ALPHABET).toContain(ch);
    }
  });

  it('normalizes typed codes and rejects malformed ones', () => {
    expect(normalizeActivationCode(' ab2c d3ef-gh4j ')).toBe('AB2C-D3EF-GH4J');
    expect(normalizeActivationCode('AB2C-D3EF-GH4')).toBeNull();
    expect(normalizeActivationCode('AB0C-D3EF-GH4J')).toBeNull(); // '0' tidak dipakai
  });
});

describe('daysRemaining', () => {
  it('rounds up partial days and returns null for forever', () => {
    expect(daysRemaining(new Date(NOW.getTime() + 36 * 3_600_000).toISOString(), NOW)).toBe(2);
    expect(daysRemaining(null, NOW)).toBeNull();
  });
});
