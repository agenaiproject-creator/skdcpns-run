import { describe, expect, it } from 'vitest';
import {
  attemptsLeft,
  displayBadge,
  displayPriceLabel,
  effectiveAttemptLimit,
  paidLabelWarnings,
  formatRupiah,
  isReviewLocked,
  maskName,
  normalizeMaxAttempts,
  normalizePrice,
  priceLabelFromVariants,
  voucherOptionLabel,
  rankBestSessions,
} from './event';

describe('normalizeMaxAttempts', () => {
  it('treats empty or 0 as unlimited', () => {
    expect(normalizeMaxAttempts('')).toEqual({ value: null });
    expect(normalizeMaxAttempts(null)).toEqual({ value: null });
    expect(normalizeMaxAttempts(0)).toEqual({ value: null });
  });
  it('accepts 1..100 and rejects the rest', () => {
    expect(normalizeMaxAttempts('1')).toEqual({ value: 1 });
    expect(normalizeMaxAttempts(5)).toEqual({ value: 5 });
    expect(normalizeMaxAttempts(-1)).toHaveProperty('error');
    expect(normalizeMaxAttempts(101)).toHaveProperty('error');
    expect(normalizeMaxAttempts('abc')).toHaveProperty('error');
  });
});

describe('attemptsLeft', () => {
  it('counts down and never goes negative', () => {
    expect(attemptsLeft(1, 0)).toBe(1);
    expect(attemptsLeft(1, 1)).toBe(0);
    expect(attemptsLeft(1, 3)).toBe(0);
    expect(attemptsLeft(null, 9)).toBeNull();
  });
});

describe('isReviewLocked', () => {
  const now = new Date('2027-01-10T03:00:00Z');
  it('locks until the schedule ends when enabled', () => {
    expect(isReviewLocked(true, '2027-01-10T05:00:00Z', now)).toBe(true);
    expect(isReviewLocked(true, '2027-01-10T02:00:00Z', now)).toBe(false);
  });
  it('never locks when disabled or without an end time', () => {
    expect(isReviewLocked(false, '2027-01-10T05:00:00Z', now)).toBe(false);
    expect(isReviewLocked(true, null, now)).toBe(false);
  });
});

describe('label paket berbayar', () => {
  const v = [{ name: 'Hemat 1x', attempts: 1, price: 5000 }];
  it('harga: varian > label manual > "Berbayar"; gratis tetap "Gratis"', () => {
    expect(displayPriceLabel('paid', v, 'Gratis')).toBe('Rp 5.000');
    expect(displayPriceLabel('paid', [], 'Rp 25.000')).toBe('Rp 25.000');
    expect(displayPriceLabel('paid', [], 'Gratis')).toBe('Berbayar');
    expect(displayPriceLabel('paid', [], 'FREE akses')).toBe('Berbayar');
    expect(displayPriceLabel('paid', [], '')).toBe('Berbayar');
    expect(displayPriceLabel('free', [], '')).toBe('Gratis');
    expect(displayPriceLabel('paid', [], '5000')).toBe('Rp 5.000');
    expect(displayPriceLabel('paid', [], 'Rp. 7.000')).toBe('Rp 7.000');
    expect(displayPriceLabel('paid', [], 'rp25,000')).toBe('Rp 25.000');
    expect(displayPriceLabel('paid', [], 'Rp 10.000,-')).toBe('Rp 10.000');
    expect(displayPriceLabel('paid', [], 'Mulai 10rb')).toBe('Mulai 10rb');
    expect(displayPriceLabel('free', [], 'Gratis Terbatas')).toBe('Gratis Terbatas');
  });
  it('badge "gratis" disembunyikan pada paket berbayar saja', () => {
    expect(displayBadge('paid', 'GRATIS')).toBeNull();
    expect(displayBadge('paid', 'TRYOUT AKBAR')).toBe('TRYOUT AKBAR');
    expect(displayBadge('free', 'GRATIS')).toBe('GRATIS');
    expect(displayBadge('paid', '  ')).toBeNull();
  });
  it('peringatan admin', () => {
    expect(paidLabelWarnings('paid', 'GRATIS', 'Gratis')).toHaveLength(2);
    expect(paidLabelWarnings('paid', 'POPULER', 'Rp 5.000')).toHaveLength(0);
    expect(paidLabelWarnings('free', 'GRATIS', 'Gratis')).toHaveLength(0);
  });
});

describe('maskName', () => {
  it('keeps the first name and the last initial', () => {
    expect(maskName('Budi Santoso')).toBe('Budi S.');
    expect(maskName('  siti  nur rahma ')).toBe('siti R.');
  });
  it('masks single names', () => {
    expect(maskName('Andi')).toBe('And***');
    expect(maskName('Al')).toBe('A***');
    expect(maskName('')).toBe('Peserta');
  });
});

describe('rankBestSessions', () => {
  it('keeps each user best session and breaks ties by speed then finish time', () => {
    const ranked = rankBestSessions([
      { userId: 1, score: 300, durationMs: 90, finishedAt: '2027-01-10T02:00:00Z' },
      { userId: 2, score: 350, durationMs: 100, finishedAt: '2027-01-10T02:10:00Z' },
      { userId: 3, score: 350, durationMs: 80, finishedAt: '2027-01-10T02:20:00Z' },
      { userId: 1, score: 360, durationMs: 120, finishedAt: '2027-01-10T03:00:00Z' },
      { userId: 4, score: 350, durationMs: 80, finishedAt: '2027-01-10T02:05:00Z' },
    ]);
    expect(ranked.map((r) => [r.rank, r.userId, r.score])).toEqual([
      [1, 1, 360],
      [2, 4, 350],
      [3, 3, 350],
      [4, 2, 350],
    ]);
  });
});

describe('voucher quota', () => {
  it('uses voucher quota over package limit', () => {
    expect(effectiveAttemptLimit(1, null)).toBe(1);
    expect(effectiveAttemptLimit(1, 5)).toBe(5);
    expect(effectiveAttemptLimit(null, undefined)).toBeNull();
  });
  it('parses prices', () => {
    expect(normalizePrice('Rp 19.000')).toEqual({ value: 19000 });
    expect(normalizePrice(5000)).toEqual({ value: 5000 });
    expect(normalizePrice('')).toEqual({ value: 0 });
    expect(formatRupiah(19000)).toMatch(/^Rp 19.000$/);
  });
});

describe('voucher labels', () => {
  it('builds package price label from variants', () => {
    expect(priceLabelFromVariants([])).toBeNull();
    expect(priceLabelFromVariants([{ name: 'A', attempts: 1, price: 5000 }])).toMatch(/^Rp 5.000$/);
    expect(
      priceLabelFromVariants([
        { name: 'B', attempts: 5, price: 19000 },
        { name: 'A', attempts: 1, price: 5000 },
      ])
    ).toMatch(/^mulai Rp 5.000$/);
  });
  it('does not repeat attempts already in the name', () => {
    expect(voucherOptionLabel({ name: 'Hemat 1x', attempts: 1, price: 5000 })).toMatch(/^Hemat 1x · Rp 5.000$/);
    expect(voucherOptionLabel({ name: 'Hemat', attempts: 1, price: 5000 })).toMatch(/^Hemat · 1x · Rp 5.000$/);
    expect(voucherOptionLabel({ name: 'Bebas', attempts: null, price: 0 })).toBe('Bebas · Rp 0');
  });
});
