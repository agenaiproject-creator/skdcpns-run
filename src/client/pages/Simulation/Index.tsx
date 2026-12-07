import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../lib/api';
import type { SimulationCatalogItem } from '../../../shared/types';
import { voucherOptionLabel } from '../../../shared/event';
import { formatWib } from '../../../shared/datetime';

interface SimHistoryItem {
  id: number;
  simulation_title: string;
  finished_at: string;
  total_questions: number;
  correct_answers_count: number;
  score: number;
  passing_score: number;
  is_passed: boolean;
}

export default function SimulationIndex() {
  const navigate = useNavigate();
  const [simulations, setSimulations] = useState<SimulationCatalogItem[]>([]);
  const [history, setHistory] = useState<SimHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tokenModalSim, setTokenModalSim] = useState<SimulationCatalogItem | null>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [tokenError, setTokenError] = useState('');
  const [starting, setStarting] = useState(false);
  const [confirmSim, setConfirmSim] = useState<SimulationCatalogItem | null>(null);
  const [startError, setStartError] = useState<{ message: string; activeSessionId: number | null } | null>(null);
  const [redeemOpen, setRedeemOpen] = useState(false);
  const [redeemFor, setRedeemFor] = useState<SimulationCatalogItem | null>(null);
  const [codeInput, setCodeInput] = useState('');
  const [redeemError, setRedeemError] = useState('');
  const [redeeming, setRedeeming] = useState(false);
  const [notice, setNotice] = useState('');
  const [now, setNow] = useState(() => Date.now());

  // Detak per detik untuk hitung mundur jadwal; muat ulang saat jadwal mulai/selesai terlewati
  const lastTick = useRef(Date.now());
  useEffect(() => {
    const t = setInterval(() => {
      const prev = lastTick.current;
      const next = Date.now();
      lastTick.current = next;
      setNow(next);
      const crossed = simulations.some((s) =>
        [s.start_time_iso, s.end_time_iso].some((iso) => {
          if (!iso) return false;
          const at = new Date(iso).getTime();
          return prev < at && next >= at;
        })
      );
      if (crossed) load();
    }, 1000);
    return () => clearInterval(t);
  }, [simulations]);

  const load = () =>
    apiFetch<{ simulations: SimulationCatalogItem[]; myHistory: SimHistoryItem[] }>('/api/simulations')
      .then((res) => {
        setSimulations(res.simulations);
        setHistory(res.myHistory);
      })
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const openRedeem = (sim: SimulationCatalogItem | null = null) => {
    setRedeemFor(sim);
    setCodeInput('');
    setRedeemError('');
    setRedeemOpen(true);
  };

  const submitRedeem = async () => {
    setRedeeming(true);
    setRedeemError('');
    try {
      const res = await apiFetch<{
        simulation_title: string;
        expires_at: string | null;
        attempts_added: number | null;
        attempts_quota: number | null;
      }>('/api/access/redeem', {
        method: 'POST',
        body: JSON.stringify({ code: codeInput }),
      });
      setRedeemOpen(false);
      setNotice(
        `Paket "${res.simulation_title}" aktif ${res.expires_at ? `sampai ${res.expires_at}` : 'selamanya'}` +
          (res.attempts_added ? ` · +${res.attempts_added} kesempatan (total ${res.attempts_quota}x)` : '') +
          '. Selamat berlatih!'
      );
      await load();
    } catch (err) {
      setRedeemError(err instanceof ApiError ? err.message : 'Gagal mengaktifkan kode.');
    } finally {
      setRedeeming(false);
    }
  };

  const isLocked = (sim: SimulationCatalogItem) =>
    !sim.active_session_id && (sim.access_status === 'locked' || sim.access_status === 'expired');
  /** Paket berbayar yang kesempatannya habis: bisa ditambah dengan kode voucher baru. */
  const needsMoreAttempts = (sim: SimulationCatalogItem) =>
    !sim.active_session_id && sim.access_type === 'paid' && sim.attempts_left === 0;

  const startSimulation = async (sim: SimulationCatalogItem, token = '') => {
    setStarting(true);
    setTokenError('');
    setStartError(null);
    try {
      const res = await apiFetch<{ session_id: number }>(`/api/simulations/start/${sim.id}`, {
        method: 'POST',
        body: JSON.stringify({ token }),
      });
      navigate(`/simulasi/${res.session_id}`);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Gagal memulai simulasi.';
      const activeId = err instanceof ApiError ? Number(err.data.active_session_id) || null : null;
      setTokenError(message);
      setStartError({ message, activeSessionId: activeId });
      setStarting(false);
    }
  };

  /** Kalimat pemakaian kesempatan, ditampilkan sebelum ujian dimulai. */
  const quotaText = (sim: SimulationCatalogItem) =>
    sim.attempts_left !== null && sim.attempts_left !== undefined
      ? `Memulai ujian akan memakai 1 kesempatan (tersisa ${sim.attempts_left}${
          sim.max_attempts ? ` dari ${sim.max_attempts}` : ''
        }). Kesempatan yang sudah dipakai tidak dapat dikembalikan.`
      : 'Paket ini tidak dibatasi jumlah kesempatan.';

  const handleClickStart = (sim: SimulationCatalogItem) => {
    if (sim.active_session_id) {
      navigate(`/simulasi/${sim.active_session_id}`);
      return;
    }
    if (sim.has_token) {
      setTokenInput('');
      setTokenError('');
      setTokenModalSim(sim);
    } else {
      setStartError(null);
      setConfirmSim(sim);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold text-xl text-gray-800">🎯 Try Out CAT SKD CPNS</h2>
          <button
            type="button"
            onClick={() => openRedeem()}
            className="px-4 py-2 rounded-xl bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 font-bold text-sm"
          >
            🎟️ Punya kode aktivasi?
          </button>
        </div>
      }
    >
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {notice && (
          <div
            role="status"
            className="flex items-start justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"
          >
            <span>✅ {notice}</span>
            <button type="button" onClick={() => setNotice('')} className="text-emerald-700 font-black" aria-label="Tutup">
              ✕
            </button>
          </div>
        )}
        {loading ? (
          <div className="p-8 text-center text-gray-500">Memuat daftar ujian simulasi...</div>
        ) : simulations.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-500">
            Belum ada paket Try Out yang aktif saat ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {simulations.map((sim) => (
              <div
                key={sim.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {sim.badge && (
                        <span className="px-2.5 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 text-xs font-black uppercase">
                          ★ {sim.badge}
                        </span>
                      )}
                      <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold">
                        📝 {sim.questions_count} Soal • ⏱️ {sim.duration_minutes} Menit
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AccessBadge sim={sim} />
                      {sim.has_token && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                          🔑 Wajib Token
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-gray-900">{sim.title}</h3>
                  {sim.description && <p className="text-sm text-gray-600">{sim.description}</p>}

                  <div className="grid grid-cols-2 gap-2 text-xs bg-gray-50 p-3 rounded-xl">
                    <div>
                      <span className="text-gray-500 block">Passing Grade</span>
                      <strong className="text-indigo-700 text-sm">{sim.passing_score} Poin</strong>
                    </div>
                    <ScheduleStatus sim={sim} now={now} />
                    {sim.max_attempts != null && !(isLocked(sim) && sim.voucher_variants?.length) && (
                      <div className="col-span-2">
                        <span className="text-gray-500 block">Kesempatan mengerjakan</span>
                        <strong className="text-gray-900">
                          {sim.max_attempts}x · sisa {sim.attempts_left ?? 0}
                        </strong>
                        {sim.attempts_from_voucher && <span className="text-gray-500"> (dari voucher)</span>}
                      </div>
                    )}
                    {sim.voucher_variants && sim.voucher_variants.length > 0 && (isLocked(sim) || needsMoreAttempts(sim)) && (
                      <div className="col-span-2">
                        <span className="text-gray-500 block mb-1">Pilihan voucher</span>
                        <div className="flex flex-wrap gap-1.5">
                          {sim.voucher_variants.map((v) => (
                            <span
                              key={v.name}
                              className="px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-purple-900 font-bold"
                            >
                              {voucherOptionLabel(v)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {sim.review_locked && (
                      <div className="col-span-2 text-gray-600">
                        📌 Pembahasan dibuka setelah jadwal selesai
                        {sim.end_time_iso ? ` (${formatLocal(sim.end_time_iso)})` : ''}.
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t flex items-center justify-between gap-3">
                  {sim.completed_session && (
                    <div className="flex flex-col gap-1">
                      <Link
                        to={`/simulasi/${sim.completed_session.id}/review`}
                        className="text-xs font-bold text-indigo-600 hover:underline"
                      >
                        Skor Terakhir: {sim.completed_session.score} (
                        {sim.completed_session.is_passed ? 'Lulus ✅' : 'Belum Lulus'})
                      </Link>
                      <Link to={`/simulasi/paket/${sim.id}/ranking`} className="text-xs font-bold text-purple-700 hover:underline">
                        🏆 Lihat ranking
                      </Link>
                    </div>
                  )}

                  {isLocked(sim) || needsMoreAttempts(sim) ? (
                    <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
                      {sim.purchase_url && (
                        <a
                          href={sim.purchase_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl border border-purple-200 text-purple-700 hover:bg-purple-50 font-bold text-sm"
                        >
                          🛒 Cara membeli
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openRedeem(sim)}
                        className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow"
                      >
                        🎟️{' '}
                        {needsMoreAttempts(sim) && !isLocked(sim)
                          ? 'Tambah kesempatan'
                          : sim.access_status === 'expired'
                            ? 'Perpanjang dengan kode'
                            : 'Masukkan kode'}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={!sim.active_session_id && (!sim.is_open || sim.attempts_left === 0)}
                      onClick={() => handleClickStart(sim)}
                      className="ml-auto px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow disabled:opacity-40"
                    >
                      {sim.active_session_id
                        ? '▶️ Lanjutkan Ujian'
                        : sim.attempts_left === 0
                          ? '✔️ Kesempatan habis'
                          : sim.start_time_iso && now < new Date(sim.start_time_iso).getTime()
                            ? '⏳ Belum dimulai'
                            : '🚀 Mulai Simulasi'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-extrabold text-gray-900 mb-4">🏆 Riwayat Try Out Saya</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b text-xs uppercase text-gray-500">
                    <th className="py-2.5 px-3">Paket Simulasi</th>
                    <th className="py-2.5 px-3 text-center">Benar</th>
                    <th className="py-2.5 px-3 text-center">Skor / PG</th>
                    <th className="py-2.5 px-3 text-center">Status</th>
                    <th className="py-2.5 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {history.map((h) => (
                    <tr key={h.id}>
                      <td className="py-3 px-3">
                        <div className="font-bold text-gray-900">{h.simulation_title}</div>
                        <div className="text-xs text-gray-400">{h.finished_at}</div>
                      </td>
                      <td className="py-3 px-3 text-center font-bold">
                        {h.correct_answers_count}/{h.total_questions}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-black text-indigo-700">
                        {h.score} / {h.passing_score}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                            h.is_passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {h.is_passed ? '✅ LULUS' : '❌ BELUM LULUS'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <Link to={`/simulasi/${h.id}/review`} className="text-purple-600 font-bold text-xs hover:underline">
                          Pembahasan →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Konfirmasi mulai ujian (pemakaian kesempatan) */}
      {confirmSim && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div role="dialog" aria-modal="true" className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">Mulai Try Out sekarang?</h3>
            <p className="mt-1 text-sm font-medium text-slate-700">{confirmSim.title}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 list-disc pl-5">
              <li>{quotaText(confirmSim)}</li>
              <li>
                Waktu {confirmSim.duration_minutes} menit langsung berjalan dan tidak bisa dijeda. Bila terputus, lanjutkan
                dari perangkat mana pun selama waktu belum habis.
              </li>
              <li>Pastikan koneksi stabil dan Anda punya waktu luang yang cukup.</li>
            </ul>
            {startError && (
              <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
                {startError.message}
                {startError.activeSessionId && (
                  <button
                    type="button"
                    onClick={() => navigate(`/simulasi/${startError.activeSessionId}`)}
                    className="mt-2 block font-semibold text-rose-800 underline"
                  >
                    Buka ujian yang sedang berjalan
                  </button>
                )}
              </div>
            )}
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmSim(null)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={starting}
                onClick={() => startSimulation(confirmSim)}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-60"
              >
                {starting ? 'Memulai…' : 'Mulai sekarang'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Input Token */}
      {tokenModalSim && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-black text-gray-900">🔑 Masukkan Token Ujian</h3>
            <p className="text-sm text-gray-600">
              Simulasi <strong>{tokenModalSim.title}</strong> membutuhkan kode token dari pengawas/admin.
            </p>
            <input
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value.toUpperCase())}
              placeholder="Contoh: SKD2026"
              className="w-full text-center font-mono font-black text-xl tracking-widest rounded-xl border-gray-300 uppercase"
            />
            <p className="text-xs text-gray-500">{quotaText(tokenModalSim)}</p>
            {tokenError && <p className="text-xs font-bold text-rose-600">⚠️ {tokenError}</p>}
            {startError?.activeSessionId && (
              <button
                type="button"
                onClick={() => navigate(`/simulasi/${startError.activeSessionId}`)}
                className="text-xs font-semibold text-blue-700 underline"
              >
                Buka ujian yang sedang berjalan
              </button>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setTokenModalSim(null)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={starting}
                onClick={() => startSimulation(tokenModalSim, tokenInput)}
                className="px-5 py-2 rounded-xl bg-purple-600 text-white text-sm font-black"
              >
                {starting ? 'Memvalidasi...' : 'Mulai Ujian →'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Kode Aktivasi */}
      {redeemOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitRedeem();
            }}
            className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-black text-gray-900">🎟️ Masukkan Kode Aktivasi</h3>
            <p className="text-sm text-gray-600">
              {redeemFor ? (
                <>
                  Masukkan kode untuk membuka <strong>{redeemFor.title}</strong>.
                </>
              ) : (
                'Kode aktivasi akan membuka paket try out yang Anda beli di akun ini.'
              )}{' '}
              Setiap kode hanya bisa dipakai satu kali.
            </p>
            <input
              type="text"
              autoFocus
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
              placeholder="XXXX-XXXX-XXXX"
              aria-label="Kode aktivasi"
              autoComplete="off"
              spellCheck={false}
              maxLength={20}
              className="w-full text-center font-mono font-black text-xl tracking-widest rounded-xl border-gray-300 uppercase"
            />
            {redeemError && <p className="text-xs font-bold text-rose-600">⚠️ {redeemError}</p>}
            {redeemFor?.purchase_url && (
              <p className="text-xs text-gray-500">
                Belum punya kode?{' '}
                <a
                  href={redeemFor.purchase_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-purple-700 hover:underline"
                >
                  Lihat cara membeli →
                </a>
              </p>
            )}
            <p className="text-[11px] text-gray-400">
              Kode tidak bisa diaktifkan?{' '}
              <Link to="/kebijakan-refund" target="_blank" className="font-semibold text-gray-500 hover:underline">
                Lihat Kebijakan Refund
              </Link>
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRedeemOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-bold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={redeeming || codeInput.trim().length < 12}
                className="px-5 py-2 rounded-xl bg-purple-600 text-white text-sm font-black disabled:opacity-40"
              >
                {redeeming ? 'Memeriksa...' : 'Aktifkan'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AuthenticatedLayout>
  );
}

/** Tanggal/jam dalam WIB (sama untuk semua peserta), mis. "Sab, 10 Jan 2027 08.00 WIB". */
function formatLocal(iso: string): string {
  return formatWib(iso, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d > 0 ? `${d} hari ` : ''}${pad(h)}:${pad(m)}:${pad(s)}`;
}

function ScheduleStatus({ sim, now }: { sim: SimulationCatalogItem; now: number }) {
  const start = sim.start_time_iso ? new Date(sim.start_time_iso).getTime() : null;
  const end = sim.end_time_iso ? new Date(sim.end_time_iso).getTime() : null;

  let label: string;
  let value: string;
  let cls = 'text-gray-900';
  if (start !== null && now < start) {
    label = `Dimulai ${formatLocal(sim.start_time_iso as string)}`;
    value = `⏳ ${formatCountdown(start - now)}`;
    cls = 'text-indigo-700 tabular-nums';
  } else if (end !== null && now > end) {
    label = 'Status jadwal';
    value = '🔴 Sudah selesai';
    cls = 'text-rose-600';
  } else if (end !== null) {
    label = `Ditutup ${formatLocal(sim.end_time_iso as string)}`;
    value = `🟢 Sisa ${formatCountdown(end - now)}`;
    cls = 'text-emerald-700 tabular-nums';
  } else {
    label = 'Status jadwal';
    value = sim.is_open ? '🟢 Terbuka' : '🔴 Ditutup';
    cls = sim.is_open ? 'text-emerald-600' : 'text-rose-600';
  }
  return (
    <div>
      <span className="text-gray-500 block">{label}</span>
      <strong className={cls}>{value}</strong>
    </div>
  );
}

function AccessBadge({ sim }: { sim: SimulationCatalogItem }) {
  const base = 'px-2.5 py-1 rounded-full text-xs font-extrabold';
  switch (sim.access_status) {
    case 'active':
      return (
        <span className={`${base} bg-emerald-100 text-emerald-800`} title={sim.access_expires_at ?? undefined}>
          ✓ Aktif
          {sim.access_days_left === null || sim.access_days_left === undefined
            ? ' · selamanya'
            : ` · ${sim.access_days_left} hari lagi`}
        </span>
      );
    case 'expired':
      return <span className={`${base} bg-rose-100 text-rose-800`}>⌛ Masa aktif habis</span>;
    case 'locked':
      return (
        <span className={`${base} bg-gray-100 text-gray-800`}>
          🔒 {sim.price_label && sim.price_label !== 'Gratis' ? sim.price_label : 'Berbayar'}
        </span>
      );
    default:
      return <span className={`${base} bg-emerald-100 text-emerald-800`}>{sim.price_label || 'Gratis'}</span>;
  }
}
