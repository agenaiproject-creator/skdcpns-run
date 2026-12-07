import { describe, expect, it } from 'vitest';
import { formatWib, isoToWibInput, sqliteUtcToIso, wibInputToIso } from './datetime';

describe('input jadwal WIB', () => {
  it('ISO UTC -> input WIB dan kembali lagi', () => {
    expect(isoToWibInput('2026-12-12T03:24:00.000Z')).toBe('2026-12-12T10:24');
    expect(wibInputToIso('2026-12-12T10:24')).toBe('2026-12-12T03:24:00.000Z');
    expect(wibInputToIso(isoToWibInput('2026-12-31T18:30:00.000Z'))).toBe('2026-12-31T18:30:00.000Z');
  });
  it('kosong / tidak valid', () => {
    expect(isoToWibInput(null)).toBe('');
    expect(wibInputToIso('')).toBeNull();
    expect(wibInputToIso('besok')).toBeNull();
  });
});

describe('sqliteUtcToIso', () => {
  it('menandai string datetime SQLite sebagai UTC', () => {
    expect(sqliteUtcToIso('2026-12-12 03:24:00')).toBe('2026-12-12T03:24:00Z');
  });
  it('membiarkan ISO dan nilai kosong', () => {
    expect(sqliteUtcToIso('2026-12-12T03:24:00.000Z')).toBe('2026-12-12T03:24:00.000Z');
    expect(sqliteUtcToIso(null)).toBeNull();
  });
});

describe('formatWib', () => {
  it('menampilkan jam WIB (UTC+7) apa pun zona waktu proses', () => {
    // 03.24 UTC = 10.24 WIB
    expect(formatWib('2026-12-12T03:24:00Z')).toBe('12 Des 2026, 10.24 WIB');
  });
  it('membaca string SQLite tanpa zona sebagai UTC', () => {
    expect(formatWib('2026-12-12 03:24:00')).toBe('12 Des 2026, 10.24 WIB');
  });
  it('mengganti tanggal bila melewati tengah malam WIB', () => {
    // 18.30 UTC tanggal 31 = 01.30 WIB tanggal 1
    expect(formatWib('2026-12-31T18:30:00Z')).toBe('01 Jan 2027, 01.30 WIB');
  });
  it('tanpa jam tidak memberi akhiran WIB; akhiran bisa dimatikan', () => {
    expect(formatWib('2026-12-12T03:24:00Z', { day: 'numeric', month: 'long', year: 'numeric' })).toBe('12 Desember 2026');
    expect(formatWib('2026-12-12T03:24:00Z', undefined, false)).toBe('12 Des 2026, 10.24');
  });
  it('nilai kosong / tidak valid', () => {
    expect(formatWib(null)).toBe('-');
    expect(formatWib('bukan tanggal')).toBe('bukan tanggal');
  });
});
