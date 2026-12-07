import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch, ApiError } from '../lib/api';

interface Props {
  /** Endpoint POST untuk memindahkan ujian ke perangkat ini. */
  takeOverEndpoint: string;
  deviceLabel?: string | null;
  /** true bila perangkat ini tadinya memegang ujian lalu diambil alih perangkat lain. */
  movedAway?: boolean;
  onTakenOver: () => void;
}

/** Layar saat ujian sedang dipegang perangkat lain. */
export default function ExamDeviceLock({ takeOverEndpoint, deviceLabel, movedAway, onTakenOver }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const takeOver = async () => {
    setBusy(true);
    setError('');
    try {
      await apiFetch(takeOverEndpoint, { method: 'POST' });
      onTakenOver();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal memindahkan ujian. Coba lagi.');
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div role="alertdialog" aria-modal="true" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-slate-900">
          {movedAway ? 'Ujian dipindahkan ke perangkat lain' : 'Ujian sedang dikerjakan di perangkat lain'}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {movedAway
            ? 'Ujian ini sekarang dikerjakan di perangkat lain, jadi perangkat ini dikunci.'
            : 'Satu ujian hanya bisa dikerjakan di satu perangkat pada satu waktu.'}
          {deviceLabel ? (
            <>
              {' '}
              Perangkat aktif: <b className="text-slate-800">{deviceLabel}</b>.
            </>
          ) : null}
        </p>
        <ul className="mt-3 space-y-1 text-sm text-slate-600 list-disc pl-5">
          <li>Jawaban yang sudah tersimpan tetap aman.</li>
          <li>Waktu ujian terus berjalan dan tidak bertambah.</li>
          <li>Setiap perpindahan perangkat dicatat oleh sistem.</li>
        </ul>
        {error && <p className="mt-3 text-sm font-medium text-rose-600">{error}</p>}
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Link
            to="/simulasi"
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Kembali
          </Link>
          <button
            type="button"
            onClick={takeOver}
            disabled={busy}
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {busy ? 'Memindahkan…' : 'Lanjutkan di perangkat ini'}
          </button>
        </div>
      </div>
    </div>
  );
}
