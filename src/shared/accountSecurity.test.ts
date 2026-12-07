import { describe, expect, it } from 'vitest';
import { accountRiskSignals, deviceLabelFromUserAgent } from './accountSecurity';

describe('deviceLabelFromUserAgent', () => {
  it('mengenali browser & OS umum', () => {
    expect(
      deviceLabelFromUserAgent(
        'Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
      )
    ).toBe('Chrome · Android');
    expect(
      deviceLabelFromUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 Edg/124.0'
      )
    ).toBe('Edge · Windows');
    expect(
      deviceLabelFromUserAgent(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1'
      )
    ).toBe('Safari · iOS');
    expect(deviceLabelFromUserAgent('')).toBe('Perangkat tidak dikenal');
  });
});

describe('accountRiskSignals', () => {
  const now = new Date('2027-01-10T00:00:00Z');
  const login = (city: string, device: string, daysAgo: number) => ({
    event: 'login',
    city,
    device_label: device,
    ip: null,
    created_at: new Date(now.getTime() - daysAgo * 86_400_000).toISOString(),
  });

  it('tidak ada tanda untuk pemakaian wajar (HP + laptop, satu kota)', () => {
    const ev = [login('Bandung', 'Chrome · Android', 1), login('Bandung', 'Edge · Windows', 2)];
    expect(accountRiskSignals(ev, 0, now)).toEqual([]);
  });

  it('memberi peringatan untuk banyak kota, banyak perangkat, dan pindah ujian berulang', () => {
    const ev = [
      login('Bandung', 'Chrome · Android', 1),
      login('Medan', 'Edge · Windows', 2),
      login('Makassar', 'Safari · iOS', 3),
      login('Surabaya', 'Firefox · Linux', 10),
    ];
    const msgs = accountRiskSignals(ev, 4, now).map((s) => s.message);
    expect(msgs.some((m) => m.includes('kota'))).toBe(true);
    expect(msgs.some((m) => m.includes('jenis perangkat'))).toBe(true);
    expect(msgs.some((m) => m.includes('dipindah'))).toBe(true);
  });

  it('mengabaikan login yang sudah lama', () => {
    const ev = [login('A', 'x', 40), login('B', 'y', 41), login('C', 'z', 42)];
    expect(accountRiskSignals(ev, 0, now)).toEqual([]);
  });
});
