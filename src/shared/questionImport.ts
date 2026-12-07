/**
 * Impor soal massal dari Excel (salin-tempel) atau file CSV/TSV.
 * Fungsi murni: dipakai halaman admin untuk membaca file, server memvalidasi ulang.
 */

export const IMPORT_MAX_ROWS = 500;
export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const IMPORT_COLUMNS = [
  'kategori',
  'soal',
  'opsi_a',
  'opsi_b',
  'opsi_c',
  'opsi_d',
  'opsi_e',
  'kunci',
  'bobot_tkp',
  'pembahasan',
  'gambar',
] as const;

/** Contoh isi template (TWK, TIU pilihan ganda kompleks, TKP berbobot). */
export const IMPORT_TEMPLATE_ROWS: string[][] = [
  [...IMPORT_COLUMNS],
  [
    'Tes Wawasan Kebangsaan (TWK)',
    'Sila keempat Pancasila dilambangkan dengan...',
    'Bintang',
    'Rantai',
    'Pohon beringin',
    'Kepala banteng',
    'Padi dan kapas',
    'D',
    '',
    'Kepala banteng melambangkan sila keempat: Kerakyatan yang dipimpin oleh hikmat kebijaksanaan...',
    '',
  ],
  [
    'Silogisme & Penalaran Analitis',
    'Semua pegawai disiplin. Sebagian pegawai gemar membaca. Pernyataan yang BENAR (pilih semua yang benar)...',
    'Sebagian yang gemar membaca disiplin',
    'Semua yang disiplin gemar membaca',
    'Sebagian pegawai disiplin dan gemar membaca',
    'Tidak ada pegawai yang gemar membaca',
    '',
    'A,C',
    '',
    'Kunci lebih dari satu = pilihan ganda kompleks.',
    '',
  ],
  [
    'Tes Karakteristik Pribadi (TKP)',
    'Rekan kerja Anda sering terlambat menyelesaikan bagian tugas tim. Sikap Anda...',
    'Melaporkannya ke atasan',
    'Membiarkannya',
    'Mengajaknya berdiskusi empat mata dan mencari solusi bersama',
    'Mengerjakan bagiannya diam-diam',
    'Menyindirnya di grup kantor',
    '',
    '4,1,5,3,2',
    'Bobot TKP diisi berurutan untuk opsi A sampai E (masing-masing 1-5, tanpa duplikat).',
    '',
  ],
];

/** Pembacaan CSV/TSV sesuai RFC 4180: kutip ganda, "" di dalam kutip, baris baru di dalam sel. */
export function parseDelimited(input: string, delimiter?: string): string[][] {
  let text = input.replace(/^﻿/, '');
  // Petunjuk Excel "sep=;" di baris pertama: pakai pemisah itu lalu buang barisnya
  const sep = /^sep=(.)\r?\n/i.exec(text);
  if (sep) text = text.slice(sep[0].length);
  const delim = delimiter ?? sep?.[1] ?? detectDelimiter(text);
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"' && field === '') {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  // Buang baris kosong total
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

/** Tab (salin dari Excel) > titik koma (CSV Excel lokal Indonesia) > koma. Dilihat dari baris pertama. */
export function detectDelimiter(text: string): string {
  const firstLine = text.split(/\r?\n/, 1)[0] || '';
  const count = (d: string) => firstLine.split(d).length - 1;
  if (count('\t') > 0) return '\t';
  return count(';') > count(',') ? ';' : ',';
}

/** Ubah sel menjadi teks CSV yang aman (untuk template). */
export function toCsv(rows: string[][], delimiter = ','): string {
  const esc = (v: string) => (/[",;\t\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  return rows.map((r) => r.map(esc).join(delimiter)).join('\r\n');
}

/** Template siap dibuka Excel (Indonesia maupun Inggris): BOM UTF-8 + petunjuk pemisah "sep=;". */
export function buildTemplateCsv(): string {
  return `﻿sep=;\r\n${toCsv(IMPORT_TEMPLATE_ROWS, ';')}\r\n`;
}

const HEADER_ALIASES: Record<string, (typeof IMPORT_COLUMNS)[number]> = {
  kategori: 'kategori',
  category: 'kategori',
  subtes: 'kategori',
  soal: 'soal',
  pertanyaan: 'soal',
  question: 'soal',
  a: 'opsi_a',
  b: 'opsi_b',
  c: 'opsi_c',
  d: 'opsi_d',
  e: 'opsi_e',
  kunci: 'kunci',
  kunci_jawaban: 'kunci',
  jawaban: 'kunci',
  bobot: 'bobot_tkp',
  bobot_tkp: 'bobot_tkp',
  pembahasan: 'pembahasan',
  penjelasan: 'pembahasan',
  gambar: 'gambar',
  gambar_url: 'gambar',
  image_url: 'gambar',
};

function normalizeHeader(h: string): (typeof IMPORT_COLUMNS)[number] | null {
  const key = h.trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (/^opsi_[a-e]$/.test(key)) return key as (typeof IMPORT_COLUMNS)[number];
  if (/^opsi[a-e]$/.test(key)) return `opsi_${key.slice(-1)}` as (typeof IMPORT_COLUMNS)[number];
  return HEADER_ALIASES[key] ?? null;
}

export interface ImportCategory {
  id: number;
  name: string;
}

/** Data satu soal siap dikirim ke API (bentuk sama dengan form tambah soal). */
export interface ImportQuestionPayload {
  row: number;
  category_id: number;
  question_text: string;
  image_url: string | null;
  question_type: 'single' | 'multiple';
  options: (string | { text: string; points: number })[];
  correct_answers: string[];
  explanation: string | null;
}

export interface ImportRowResult {
  row: number;
  category_name: string;
  question_text: string;
  payload: ImportQuestionPayload | null;
  error: string | null;
}

/** Cocokkan kategori: ID, nama persis (tanpa beda huruf besar/kecil), atau potongan nama yang hanya cocok ke satu kategori (mis. "TKP"). */
export function resolveCategory(value: string, categories: ImportCategory[]): ImportCategory | null {
  const v = value.trim().toLowerCase();
  if (!v) return null;
  if (/^\d+$/.test(v)) return categories.find((c) => c.id === Number(v)) ?? null;
  const exact = categories.find((c) => c.name.trim().toLowerCase() === v);
  if (exact) return exact;
  const partial = categories.filter((c) => c.name.toLowerCase().includes(v));
  return partial.length === 1 ? partial[0] : null;
}

const isTkpCategory = (name: string) => /karakteristik pribadi|\btkp\b/i.test(name);

/**
 * Petakan tabel (baris pertama = judul kolom) menjadi soal.
 * Kesalahan format per baris dilaporkan; aturan isi soal (jumlah opsi, kunci, bobot) divalidasi ulang di server.
 */
export function mapImportRows(table: string[][], categories: ImportCategory[]): { results: ImportRowResult[]; headerError: string | null } {
  if (table.length < 2) return { results: [], headerError: 'Tidak ada data. Baris pertama harus judul kolom, mulai baris kedua berisi soal.' };
  const header = table[0].map(normalizeHeader);
  const col = (name: (typeof IMPORT_COLUMNS)[number]) => header.indexOf(name);
  const missing = (['kategori', 'soal', 'opsi_a', 'opsi_b'] as const).filter((n) => col(n) < 0);
  if (missing.length) {
    return {
      results: [],
      headerError: `Kolom wajib tidak ditemukan: ${missing.join(', ')}. Gunakan template agar judul kolom sesuai.`,
    };
  }
  if (table.length - 1 > IMPORT_MAX_ROWS) {
    return { results: [], headerError: `Maksimal ${IMPORT_MAX_ROWS} soal sekali impor (file berisi ${table.length - 1}). Bagi menjadi beberapa bagian.` };
  }

  const results = table.slice(1).map((cells, idx): ImportRowResult => {
    const row = idx + 2; // nomor baris seperti di Excel
    const get = (name: (typeof IMPORT_COLUMNS)[number]) => (col(name) >= 0 ? (cells[col(name)] ?? '').trim() : '');
    const categoryText = get('kategori');
    const question = get('soal');
    const base = { row, category_name: categoryText, question_text: question };
    const fail = (error: string): ImportRowResult => ({ ...base, payload: null, error });

    const category = resolveCategory(categoryText, categories);
    if (!category) return fail(categoryText ? `Kategori "${categoryText}" tidak ditemukan.` : 'Kategori kosong.');
    if (!question) return fail('Teks soal kosong.');

    // Opsi A-E berurutan; huruf kosong di tengah tidak boleh (mis. A, B, D tanpa C)
    const raw = OPTION_LETTERS.map((l) => get(`opsi_${l.toLowerCase()}` as (typeof IMPORT_COLUMNS)[number]));
    const lastFilled = raw.reduce((last, v, i) => (v ? i : last), -1);
    const options = raw.slice(0, lastFilled + 1);
    if (options.some((o) => !o)) return fail('Opsi tidak boleh kosong di tengah (isi berurutan mulai A).');
    if (new Set(options.map((o) => o.toLowerCase())).size !== options.length) return fail('Ada opsi yang isinya sama persis.');

    const resolved = { ...base, category_name: category.name };
    const image = get('gambar') || null;
    const explanation = get('pembahasan') || null;

    if (isTkpCategory(category.name)) {
      const weights = get('bobot_tkp')
        .split(/[,;\s/|]+/)
        .filter(Boolean)
        .map(Number);
      if (options.length !== 5) return { ...resolved, payload: null, error: 'Soal TKP wajib 5 opsi (A-E).' };
      if (weights.length !== 5 || weights.some((w) => !Number.isInteger(w))) {
        return { ...resolved, payload: null, error: 'Isi kolom bobot_tkp dengan 5 angka untuk opsi A-E, mis. 4,1,5,3,2.' };
      }
      return {
        ...resolved,
        error: null,
        payload: {
          row,
          category_id: category.id,
          question_text: question,
          image_url: image,
          question_type: 'single',
          options: options.map((text, i) => ({ text, points: weights[i] })),
          correct_answers: [],
          explanation,
        },
      };
    }

    const keys = get('kunci')
      .toUpperCase()
      .split(/[,;\s/|]+/)
      .filter(Boolean);
    if (!keys.length) return { ...resolved, payload: null, error: 'Kunci jawaban kosong (isi huruf, mis. B atau A,C).' };
    const badKey = keys.find((k) => !/^[A-E]$/.test(k) || OPTION_LETTERS.indexOf(k as 'A') >= options.length);
    if (badKey) return { ...resolved, payload: null, error: `Kunci "${badKey}" tidak sesuai opsi yang tersedia (${OPTION_LETTERS.slice(0, options.length).join('/')}).` };
    const uniqueKeys = Array.from(new Set(keys));
    return {
      ...resolved,
      error: null,
      payload: {
        row,
        category_id: category.id,
        question_text: question,
        image_url: image,
        question_type: uniqueKeys.length > 1 ? 'multiple' : 'single',
        options,
        correct_answers: uniqueKeys.map((k) => options[OPTION_LETTERS.indexOf(k as 'A')]),
        explanation,
      },
    };
  });
  return { results, headerError: null };
}

/** Kunci pembanding soal duplikat: huruf kecil, spasi dirapikan. */
export function questionFingerprint(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}
