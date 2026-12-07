import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import {
  IMPORT_MAX_ROWS,
  buildTemplateCsv,
  mapImportRows,
  parseDelimited,
  type ImportCategory,
  type ImportQuestionPayload,
  type ImportRowResult,
} from '../../../../shared/questionImport';

type ServerRow = { row: number; status: 'ok' | 'duplicate' | 'error'; error?: string };
interface ServerResponse {
  dry_run: boolean;
  inserted: number;
  summary: { ok: number; duplicates: number; errors: number };
  results: ServerRow[];
}

interface PreviewRow extends ImportRowResult {
  status: 'ok' | 'duplicate' | 'error';
}

function downloadTemplate() {
  const blob = new Blob([buildTemplateCsv()], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'template-impor-soal.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminQuestionsImport() {
  const [categories, setCategories] = useState<ImportCategory[]>([]);
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [preview, setPreview] = useState<PreviewRow[] | null>(null);
  const [headerError, setHeaderError] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  const [importing, setImporting] = useState(false);
  const [done, setDone] = useState<{ inserted: number; duplicates: number } | null>(null);

  useEffect(() => {
    apiFetch<{ categories: ImportCategory[] }>('/api/admin/questions')
      .then((res) => setCategories(res.categories))
      .catch(() => setError('Gagal memuat daftar kategori.'));
  }, []);

  const reset = () => {
    setPreview(null);
    setHeaderError('');
    setError('');
    setDone(null);
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('File terlalu besar (maks 5 MB).');
      return;
    }
    if (/\.xlsx?$/i.test(file.name)) {
      setError('File .xlsx belum didukung langsung. Di Excel pilih File → Save As → "CSV UTF-8", atau blok tabelnya lalu salin-tempel ke kotak di bawah.');
      return;
    }
    reset();
    setFileName(file.name);
    setText(await file.text());
    e.target.value = '';
  };

  const payloads = useMemo(
    () => (preview || []).map((r) => r.payload).filter((p): p is ImportQuestionPayload => Boolean(p)),
    [preview]
  );

  const check = async () => {
    reset();
    const { results, headerError: hErr } = mapImportRows(parseDelimited(text), categories);
    if (hErr) {
      setHeaderError(hErr);
      return;
    }
    const valid = results.map((r) => r.payload).filter((p): p is ImportQuestionPayload => Boolean(p));
    let server = new Map<number, ServerRow>();
    if (valid.length) {
      setChecking(true);
      try {
        const res = await apiFetch<ServerResponse>('/api/admin/questions/import', {
          method: 'POST',
          body: JSON.stringify({ questions: valid, dry_run: true }),
        });
        server = new Map(res.results.map((r) => [r.row, r]));
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Gagal memeriksa data.');
        setChecking(false);
        return;
      }
      setChecking(false);
    }
    setPreview(
      results.map((r) => {
        if (r.error) return { ...r, status: 'error' as const };
        const s = server.get(r.row);
        if (s?.status === 'error') return { ...r, status: 'error' as const, error: s.error || 'Tidak valid.', payload: null };
        return { ...r, status: s?.status === 'duplicate' ? ('duplicate' as const) : ('ok' as const) };
      })
    );
  };

  const counts = useMemo(() => {
    const c = { ok: 0, duplicate: 0, error: 0 };
    (preview || []).forEach((r) => c[r.status]++);
    return c;
  }, [preview]);

  const runImport = async () => {
    if (!preview || counts.error > 0 || counts.ok === 0) return;
    setImporting(true);
    setError('');
    try {
      const res = await apiFetch<ServerResponse>('/api/admin/questions/import', {
        method: 'POST',
        body: JSON.stringify({ questions: payloads }),
      });
      setDone({ inserted: res.inserted, duplicates: res.summary.duplicates });
      setPreview(null);
      setText('');
      setFileName('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal mengimpor soal.');
    } finally {
      setImporting(false);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">📥 Impor Soal dari Excel</h2>
            <p className="text-sm text-gray-500">Tambah banyak soal sekaligus (maks {IMPORT_MAX_ROWS} per impor).</p>
          </div>
          <Link to="/admin/questions" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700">
            ⬅️ Bank Soal
          </Link>
        </div>
      }
    >
      <div className="py-8 max-w-6xl mx-auto px-4 space-y-5">
        {done && (
          <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            ✅ <b>{done.inserted} soal</b> berhasil ditambahkan ke Bank Soal
            {done.duplicates > 0 && `, ${done.duplicates} soal duplikat dilewati`}.{' '}
            <Link to="/admin/questions" className="font-bold underline">
              Lihat Bank Soal
            </Link>
          </div>
        )}
        {error && <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm font-bold text-rose-700">⚠️ {error}</div>}

        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-extrabold text-gray-900">1. Siapkan data</h3>
              <button
                type="button"
                onClick={downloadTemplate}
                className="px-3.5 py-2 rounded-xl border border-gray-300 hover:bg-gray-50 text-sm font-bold text-gray-800"
              >
                ⬇️ Unduh template Excel (CSV)
              </button>
            </div>
            <p className="text-sm text-gray-600">
              Isi template di Excel, lalu <b>blok seluruh tabel (termasuk judul kolom) → Ctrl+C → tempel di kotak ini</b>. Atau
              simpan sebagai <i>CSV UTF-8</i> dan unggah filenya.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <label className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm font-bold text-gray-800 cursor-pointer">
                📄 Pilih file CSV
                <input type="file" accept=".csv,.tsv,.txt,text/csv" onChange={onFile} className="sr-only" />
              </label>
              {fileName && <span className="text-xs text-gray-500">{fileName}</span>}
            </div>
            <label htmlFor="import-text" className="sr-only">
              Data soal
            </label>
            <textarea
              id="import-text"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setFileName('');
                setPreview(null);
                setHeaderError('');
              }}
              rows={10}
              placeholder={'kategori\tsoal\topsi_a\topsi_b\topsi_c\topsi_d\topsi_e\tkunci\tbobot_tkp\tpembahasan\n(tempel dari Excel di sini)'}
              className="w-full rounded-xl border-gray-300 font-mono text-xs"
            />
            {headerError && <p className="text-sm font-bold text-rose-600">⚠️ {headerError}</p>}
            <button
              type="button"
              onClick={check}
              disabled={!text.trim() || checking || categories.length === 0}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-black disabled:opacity-40"
            >
              {checking ? 'Memeriksa...' : '2. Periksa data'}
            </button>
          </div>

          <aside className="bg-white rounded-2xl border border-gray-200 p-5 space-y-3 text-sm text-gray-700">
            <h3 className="font-extrabold text-gray-900">Aturan kolom</h3>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>
                <b>kategori</b>: nama kategori (atau ID / singkatan unik seperti <code>TKP</code>, <code>TWK</code>).
              </li>
              <li>
                <b>opsi_a … opsi_e</b>: minimal 2 opsi, diisi berurutan.
              </li>
              <li>
                <b>kunci</b>: huruf jawaban benar, mis. <code>B</code>. Lebih dari satu (<code>A,C</code>) = pilihan ganda kompleks.
              </li>
              <li>
                <b>bobot_tkp</b> (khusus TKP, wajib 5 opsi): bobot opsi A–E, mis. <code>4,1,5,3,2</code>. Kolom kunci diabaikan.
              </li>
              <li>
                <b>pembahasan</b>, <b>gambar</b> (URL https): opsional.
              </li>
              <li>Soal yang teksnya sudah ada di kategori yang sama otomatis dilewati.</li>
            </ul>
            <div>
              <div className="font-bold text-gray-900 mb-1">Kategori tersedia</div>
              <ul className="text-xs space-y-0.5">
                {categories.map((c) => (
                  <li key={c.id}>
                    <span className="text-gray-400 tabular-nums">{c.id}</span> · {c.name}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {preview && (
          <div className="bg-white rounded-2xl border border-gray-200">
            <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-3">
              <div>
                <h3 className="font-extrabold text-gray-900">3. Pratinjau ({preview.length} baris)</h3>
                <p className="text-sm text-gray-600">
                  <span className="font-bold text-emerald-700">✓ {counts.ok} siap</span>
                  {counts.duplicate > 0 && <span className="ml-3 font-bold text-gray-500">↺ {counts.duplicate} duplikat dilewati</span>}
                  {counts.error > 0 && (
                    <span className="ml-3 font-bold text-rose-700">⚠ {counts.error} perlu diperbaiki</span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={runImport}
                disabled={importing || counts.error > 0 || counts.ok === 0}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black disabled:opacity-40"
              >
                {importing ? 'Mengimpor...' : `Impor ${counts.ok} soal`}
              </button>
            </div>
            {counts.error > 0 && (
              <p className="px-5 pb-3 text-xs text-rose-700">
                Perbaiki baris bertanda ⚠ di Excel lalu tempel ulang. Impor hanya berjalan jika semua baris valid.
              </p>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-y text-xs uppercase text-gray-500">
                    <th className="py-2.5 px-4">Baris</th>
                    <th className="py-2.5 px-4">Kategori</th>
                    <th className="py-2.5 px-4">Soal</th>
                    <th className="py-2.5 px-4">Opsi</th>
                    <th className="py-2.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {preview.map((r) => (
                    <tr key={r.row} className={r.status === 'error' ? 'bg-rose-50/50' : undefined}>
                      <td className="py-2.5 px-4 text-xs text-gray-500 tabular-nums">{r.row}</td>
                      <td className="py-2.5 px-4 text-xs text-gray-700 whitespace-nowrap">{r.category_name || '-'}</td>
                      <td className="py-2.5 px-4 text-gray-900 max-w-md">
                        <span className="line-clamp-2">{r.question_text || <i className="text-gray-400">(kosong)</i>}</span>
                      </td>
                      <td className="py-2.5 px-4 text-xs text-gray-600 whitespace-nowrap">
                        {r.payload
                          ? r.payload.options.length +
                            ' opsi · ' +
                            (r.payload.correct_answers.length
                              ? `kunci ${r.payload.correct_answers.length > 1 ? 'ganda' : 'tunggal'}`
                              : 'bobot 1–5')
                          : '-'}
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        {r.status === 'ok' && <span className="font-bold text-emerald-700">✓ Siap</span>}
                        {r.status === 'duplicate' && <span className="font-bold text-gray-500">↺ Sudah ada, dilewati</span>}
                        {r.status === 'error' && <span className="font-bold text-rose-700">⚠ {r.error}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
