import { describe, expect, it } from 'vitest';
import {
  IMPORT_TEMPLATE_ROWS,
  buildTemplateCsv,
  detectDelimiter,
  mapImportRows,
  parseDelimited,
  questionFingerprint,
  resolveCategory,
  toCsv,
} from './questionImport';

const CATS = [
  { id: 1, name: 'Quantitative Reasoning' },
  { id: 4, name: 'Silogisme & Penalaran Analitis' },
  { id: 5, name: 'Tes Karakteristik Pribadi (TKP)' },
  { id: 6, name: 'Tes Wawasan Kebangsaan (TWK)' },
];

describe('parseDelimited', () => {
  it('membaca salinan Excel (tab) dan CSV Indonesia (titik koma)', () => {
    expect(parseDelimited('a\tb\n1\t2')).toEqual([['a', 'b'], ['1', '2']]);
    expect(parseDelimited('a;b\r\n1,5;2\r\n')).toEqual([['a', 'b'], ['1,5', '2']]);
    expect(detectDelimiter('a,b,c')).toBe(',');
  });
  it('mendukung kutip, "" di dalam kutip, baris baru dalam sel, dan BOM', () => {
    const csv = '﻿soal,kunci\n"Baris 1\nBaris 2, ""kutip""",B\n';
    expect(parseDelimited(csv)).toEqual([['soal', 'kunci'], ['Baris 1\nBaris 2, "kutip"', 'B']]);
  });
  it('mengabaikan baris kosong', () => {
    expect(parseDelimited('a,b\n\n,\n1,2\n')).toEqual([['a', 'b'], ['1', '2']]);
  });
  it('file template (BOM + sep=;) dibaca kembali utuh', () => {
    expect(parseDelimited(buildTemplateCsv())).toEqual(IMPORT_TEMPLATE_ROWS);
  });
  it('template bisa dibaca ulang tanpa berubah', () => {
    expect(parseDelimited(toCsv(IMPORT_TEMPLATE_ROWS))).toEqual(IMPORT_TEMPLATE_ROWS);
    expect(parseDelimited(toCsv(IMPORT_TEMPLATE_ROWS, ';'))).toEqual(IMPORT_TEMPLATE_ROWS);
  });
});

describe('resolveCategory', () => {
  it('ID, nama persis, atau potongan nama yang unik', () => {
    expect(resolveCategory('5', CATS)?.id).toBe(5);
    expect(resolveCategory('tes wawasan kebangsaan (twk)', CATS)?.id).toBe(6);
    expect(resolveCategory('TKP', CATS)?.id).toBe(5);
    expect(resolveCategory('Tes', CATS)).toBeNull(); // ambigu
    expect(resolveCategory('Matematika', CATS)).toBeNull();
  });
});

describe('mapImportRows', () => {
  it('template menghasilkan 3 soal valid (single, multiple, TKP berbobot)', () => {
    const { results, headerError } = mapImportRows(IMPORT_TEMPLATE_ROWS, CATS);
    expect(headerError).toBeNull();
    expect(results.map((r) => r.error)).toEqual([null, null, null]);
    const [twk, multi, tkp] = results.map((r) => r.payload!);
    expect(twk).toMatchObject({ category_id: 6, question_type: 'single', correct_answers: ['Kepala banteng'], row: 2 });
    expect(twk.options).toHaveLength(5);
    expect(multi.question_type).toBe('multiple');
    expect(multi.options).toHaveLength(4);
    expect(multi.correct_answers).toEqual([
      'Sebagian yang gemar membaca disiplin',
      'Sebagian pegawai disiplin dan gemar membaca',
    ]);
    expect(tkp.options).toEqual([
      { text: 'Melaporkannya ke atasan', points: 4 },
      { text: 'Membiarkannya', points: 1 },
      { text: 'Mengajaknya berdiskusi empat mata dan mencari solusi bersama', points: 5 },
      { text: 'Mengerjakan bagiannya diam-diam', points: 3 },
      { text: 'Menyindirnya di grup kantor', points: 2 },
    ]);
  });

  it('menerima judul kolom alternatif (A..E, jawaban, pertanyaan)', () => {
    const { results } = mapImportRows(
      [
        ['Kategori', 'Pertanyaan', 'A', 'B', 'Jawaban'],
        ['TWK', '1+1?', '1', '2', 'b'],
      ],
      CATS
    );
    expect(results[0].payload).toMatchObject({ correct_answers: ['2'], category_id: 6 });
  });

  it('melaporkan kesalahan per baris dengan nomor baris Excel', () => {
    const header = ['kategori', 'soal', 'opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e', 'kunci', 'bobot_tkp'];
    const { results } = mapImportRows(
      [
        header,
        ['Matematika', 'x', 'a', 'b', '', '', '', 'A', ''],
        ['TWK', '', 'a', 'b', '', '', '', 'A', ''],
        ['TWK', 'x', 'a', '', 'c', '', '', 'A', ''],
        ['TWK', 'x', 'a', 'b', '', '', '', 'C', ''],
        ['TWK', 'x', 'a', 'b', '', '', '', '', ''],
        ['TWK', 'x', 'sama', 'Sama', '', '', '', 'A', ''],
        ['TKP', 'x', 'a', 'b', 'c', 'd', '', '', '1,2,3,4'],
        ['TKP', 'x', 'a', 'b', 'c', 'd', 'e', '', '5,4,3'],
      ],
      CATS
    );
    expect(results.map((r) => [r.row, Boolean(r.error)])).toEqual([
      [2, true],
      [3, true],
      [4, true],
      [5, true],
      [6, true],
      [7, true],
      [8, true],
      [9, true],
    ]);
    expect(results[0].error).toContain('Matematika');
    expect(results[3].error).toContain('A/B');
  });

  it('menolak file tanpa kolom wajib atau terlalu banyak baris', () => {
    expect(mapImportRows([['judul'], ['x']], CATS).headerError).toContain('kategori');
    expect(mapImportRows([['kategori']], CATS).headerError).toContain('Tidak ada data');
    const big = [['kategori', 'soal', 'opsi_a', 'opsi_b'], ...Array.from({ length: 501 }, () => ['TWK', 'x', 'a', 'b'])];
    expect(mapImportRows(big, CATS).headerError).toContain('500');
  });
});

describe('questionFingerprint', () => {
  it('mengabaikan huruf besar/kecil dan spasi berlebih', () => {
    expect(questionFingerprint('  Sila  keempat\nPancasila ')).toBe(questionFingerprint('sila keempat pancasila'));
  });
});
