import { describe, expect, it } from 'vitest';
import {
  constantTimeEqual,
  isSafeImageUrl,
  isValidEmail,
  sanitizeSelectedAnswers,
} from './security';

describe('security helpers', () => {
  it('validates safe image URLs and rejects unsafe schemes', () => {
    expect(isSafeImageUrl(null)).toBe(true);
    expect(isSafeImageUrl('')).toBe(true);
    expect(isSafeImageUrl('/images/figural/figural_1.svg')).toBe(true);
    expect(isSafeImageUrl('https://example.com/img.png')).toBe(true);
    expect(isSafeImageUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(true);

    expect(isSafeImageUrl('//evil.com/x.png')).toBe(false);
    expect(isSafeImageUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeImageUrl('data:text/html;base64,PHNjcmlwdD4=')).toBe(false);
  });

  it('sanitizes selected_answers arrays strictly', () => {
    expect(sanitizeSelectedAnswers(['A', 'B'])).toEqual(['A', 'B']);
    expect(sanitizeSelectedAnswers([])).toEqual([]);
    expect(sanitizeSelectedAnswers('A')).toBeNull();
    expect(sanitizeSelectedAnswers([123])).toBeNull();
    expect(sanitizeSelectedAnswers(Array(25).fill('A'))).toBeNull();
  });

  it('compares strings in constant time', () => {
    expect(constantTimeEqual('SKD2026', 'SKD2026')).toBe(true);
    expect(constantTimeEqual('SKD2026', 'SKD2025')).toBe(false);
    expect(constantTimeEqual('SKD', 'SKD2026')).toBe(false);
  });

  it('validates email format', () => {
    expect(isValidEmail('peserta@skdcpns.test')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
  });
});
