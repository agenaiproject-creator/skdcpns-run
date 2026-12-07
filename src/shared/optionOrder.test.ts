import { describe, expect, it } from 'vitest';
import { canShuffleOptions, orderOptionsForSession } from './optionOrder';

const OPTS = ['Bintang', 'Rantai', 'Pohon beringin', 'Kepala banteng', 'Padi dan kapas'];

describe('canShuffleOptions', () => {
  it('opsi teks biasa & TKP berbobot boleh diacak', () => {
    expect(canShuffleOptions(OPTS)).toBe(true);
    expect(canShuffleOptions([{ text: 'Menolak', points: 1 }, { text: 'Menerima', points: 5 }])).toBe(true);
    // "di atas meja" bukan rujukan ke opsi lain
    expect(canShuffleOptions(['Berkas di atas meja Direktur', 'Semua berkas disimpan', 'Tidak ada berkas'])).toBe(true);
  });
  it('label gambar (figural) tidak diacak', () => {
    expect(canShuffleOptions(['A', 'B', 'C', 'D', 'E'])).toBe(false);
    expect(canShuffleOptions(['Pilihan A', 'Pilihan B', 'Pilihan C', 'Pilihan D', 'Pilihan E'])).toBe(false);
    expect(canShuffleOptions(['Gambar (A)', 'Gambar (B)'])).toBe(false);
  });
  it('opsi yang merujuk opsi lain tidak diacak', () => {
    expect(canShuffleOptions(['1', '2', 'Semua jawaban benar'])).toBe(false);
    expect(canShuffleOptions(['x', 'y', 'A dan B'])).toBe(false);
    expect(canShuffleOptions(['x', 'y', 'Tidak ada jawaban yang tepat'])).toBe(false);
    expect(canShuffleOptions(['x', 'y', 'Pilihan di atas salah'])).toBe(false);
  });
  it('kurang dari 2 opsi', () => {
    expect(canShuffleOptions(['x'])).toBe(false);
  });
});

describe('orderOptionsForSession', () => {
  it('stabil untuk sesi & soal yang sama (muat ulang / pembahasan)', () => {
    expect(orderOptionsForSession(OPTS, 42, 7)).toEqual(orderOptionsForSession(OPTS, 42, 7));
  });
  it('tetap berisi opsi yang sama, tidak mengubah array asli', () => {
    const copy = [...OPTS];
    const out = orderOptionsForSession(OPTS, 1, 1);
    expect([...out].sort()).toEqual([...OPTS].sort());
    expect(OPTS).toEqual(copy);
  });
  it('berbeda antar sesi dan cukup merata (kunci tidak menumpuk di A)', () => {
    const firstCounts = new Map<string, number>();
    const orders = new Set<string>();
    for (let s = 1; s <= 1000; s++) {
      const out = orderOptionsForSession(OPTS, s, 99);
      orders.add(out.join('|'));
      firstCounts.set(out[0], (firstCounts.get(out[0]) || 0) + 1);
    }
    expect(orders.size).toBeGreaterThan(60); // dari 120 permutasi
    for (const opt of OPTS) {
      // tiap opsi menjadi "A" sekitar 20% (200 dari 1000)
      expect(firstCounts.get(opt)!).toBeGreaterThan(140);
      expect(firstCounts.get(opt)!).toBeLessThan(260);
    }
  });
  it('urutan asli bila dimatikan atau opsi tidak aman diacak', () => {
    expect(orderOptionsForSession(OPTS, 5, 5, false)).toEqual(OPTS);
    const fig = ['A', 'B', 'C', 'D', 'E'];
    expect(orderOptionsForSession(fig, 5, 5)).toEqual(fig);
  });
});
