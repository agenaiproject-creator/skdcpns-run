import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../lib/api';
import type { SimulationCatalogItem } from '../../../shared/types';
import { formatRupiah, voucherOptionLabel } from '../../../shared/event';
import { formatWib } from '../../../shared/datetime';
import UiIcon, { StatusDot } from '../../components/UiIcon';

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
  // Pembayaran online (Midtrans)
  const [payEnabled, setPayEnabled] = useState(false);
  const [payFor, setPayFor] = useState<SimulationCatalogItem | null>(null);
  const [payingVariant, setPayingVariant] = useState<number | null>(null);
  const [payError, setPayError] = useState('');
  const [payCheck, setPayCheck] = useState<{ tone: 'info' | 'ok' | 'warn'; text: string } | null>(null);

  useEffect(() => {
    apiFetch<{ enabled: boolean }>('/api/payments/config')
      .then((r) => setPayEnabled(Boolean(r.enabled)))
      .catch(() => setPayEnabled(false));
  }, []);

  // Kembali dari halaman bayar Midtrans: cek status pesanan sampai lunas (maks ~30 detik).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('order_id') || (params.get('bayar') ? sessionStorage.getItem('last_order_id') : null);
    if (!orderId) return;
    window.history.replaceState(null, '', '/simulasi');
    let cancelled = false;
    setPayCheck({ tone: 'info', text: 'Memeriksa status pembayaran...' });
    (async () => {
      for (let i = 0; i < 12 && !cancelled; i++) {
        try {
          const r = await apiFetch<{ status: string; simulation_title: string; variant_name: string | null }>(
            `/api/payments/orders/${encodeURIComponent(orderId)}`
          );
          if (r.status === 'paid') {
            sessionStorage.removeItem('last_order_id');
            setPayCheck({
              tone: 'ok',
              text: `Pembayaran berhasil! Paket "${r.simulation_title}"${r.variant_name ? ` (${r.variant_name})` : ''} sudah aktif. Selamat berlatih!`,
            });
            load();
            return;
          }
          if (r.status === 'failed' || r.status === 'expired') {
            setPayCheck({ tone: 'warn', text: 'Pembayaran gagal atau kedaluwarsa. Silakan coba bayar lagi.' });
            return;
          }
        } catch {
          // abaikan, coba lagi
        }
        await new Promise((res) => setTimeout(res, 2500));
      }
      if (!cancelled) {
        setPayCheck({
          tone: 'info',
          text: 'Pembayaran belum kami terima. Bila Anda memilih transfer/VA, selesaikan pembayaran lalu buka halaman ini lagi — paket aktif otomatis setelah lunas.',
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const startCheckout = async (variantId: number) => {
    setPayingVariant(variantId);
    setPayError('');
    try {
      const r = await apiFetch<{ order_id: string; redirect_url: string }>('/api/payments/checkout', {
        method: 'POST',
        body: JSON.stringify({ variant_id: variantId }),
      });
      sessionStorage.setItem('last_order_id', r.order_id);
      window.location.href = r.redirect_url;
    } catch (err) {
      setPayError(err instanceof ApiError ? err.message : 'Gagal membuat pembayaran.');
      setPayingVariant(null);
    }
  };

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
        `Paket "${res.simulation_title}" berhasil diaktifkan` +
          (res.expires_at ? ` sampai ${res.expires_at}` : '') +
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

  const startSimulation = async (sim: SimulationCatalogItem) => {
    setStarting(true);
    setStartError(null);
    try {
      const res = await apiFetch<{ session_id: number }>(`/api/simulations/start/${sim.id}`, {
        method: 'POST',
        body: JSON.stringify({}),
      });
      navigate(`/simulasi/${res.session_id}`);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Gagal memulai simulasi.';
      const activeId = err instanceof ApiError ? Number(err.data.active_session_id) || null : null;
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
    setStartError(null);
    setConfirmSim(sim);
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-3 font-bold text-xl text-gray-800">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-600/30">
              <UiIcon name="target" className="w-5 h-5" />
            </span>
            Try Out CAT SKD CPNS
          </h2>
          <button
            type="button"
            onClick={() => openRedeem()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700 font-semibold text-sm shadow-sm transition"
          >
            <UiIcon name="ticket" className="w-4 h-4 text-blue-600" />
            Punya kode aktivasi?
          </button>
        </div>
      }
    >
      <div className="py-5 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {payCheck && (
          <div
            role="status"
            className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-sm font-semibold ${
              payCheck.tone === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : payCheck.tone === 'warn'
                  ? 'border-amber-200 bg-amber-50 text-amber-900'
                  : 'border-blue-200 bg-blue-50 text-blue-900'
            }`}
          >
            <span>{payCheck.text}</span>
            <button type="button" onClick={() => setPayCheck(null)} className="opacity-60 hover:opacity-100" aria-label="Tutup">
              <UiIcon name="x" className="w-4 h-4" />
            </button>
          </div>
        )}

        {notice && (
          <div
            role="status"
            className="flex items-start justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900"
          >
            <span className="flex items-start gap-2">
              <UiIcon name="checkCircle" className="w-5 h-5 text-emerald-600" />
              {notice}
            </span>
            <button type="button" onClick={() => setNotice('')} className="text-emerald-700 opacity-60 hover:opacity-100" aria-label="Tutup">
              <UiIcon name="x" className="w-4 h-4" />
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {simulations.map((sim) => (
              <div
                key={sim.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition p-4 sm:p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {sim.badge && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-bold uppercase tracking-wide shadow-sm">
                          <UiIcon name="sparkles" className="w-3.5 h-3.5" />
                          {sim.badge}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                        <UiIcon name="document" className="w-3.5 h-3.5 text-slate-500" />
                        {sim.questions_count} Soal
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                        <UiIcon name="clock" className="w-3.5 h-3.5 text-slate-500" />
                        {sim.duration_minutes} Menit
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AccessBadge sim={sim} />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-gray-900">{sim.title}</h3>
                  {sim.description && <p className="text-sm text-gray-600">{sim.description}</p>}

                  <div className="grid grid-cols-2 gap-x-3 gap-y-3 text-xs bg-slate-50 border border-slate-100 p-3.5 rounded-xl">
                    <div>
                      <span className="text-gray-500 block">Passing Grade</span>
                      <strong className="text-blue-700 text-sm">{sim.passing_score} Poin</strong>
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
                              className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-blue-900 font-semibold"
                            >
                              {voucherOptionLabel(v)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {sim.review_locked && (
                      <div className="col-span-2 flex items-start gap-1.5 text-gray-600">
                        <UiIcon name="info" className="w-4 h-4 text-blue-500" />
                        <span>Pembahasan dibuka setelah jadwal selesai
                        {sim.end_time_iso ? ` (${formatLocal(sim.end_time_iso)})` : ''}.</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {sim.completed_session && (
                    <div className="flex flex-row flex-wrap sm:flex-col gap-x-4 gap-y-1">
                      <Link
                        to={`/simulasi/${sim.completed_session.id}/review`}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-slate-700 hover:text-blue-700"
                      >
                        <UiIcon name="chart" className="w-4 h-4 text-blue-600" />
                        Skor terakhir <strong className="text-slate-900">{sim.completed_session.score}</strong>
                        <span className={sim.completed_session.is_passed ? 'text-emerald-600' : 'text-rose-600'}>
                          · {sim.completed_session.is_passed ? 'Lulus' : 'Belum lulus'}
                        </span>
                      </Link>
                      <Link
                        to={`/simulasi/paket/${sim.id}/ranking`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700"
                      >
                        <UiIcon name="trophy" className="w-4 h-4 text-amber-500" />
                        Lihat ranking
                      </Link>
                    </div>
                  )}

                  {isLocked(sim) || needsMoreAttempts(sim) ? (
                    <div className="sm:ml-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-end gap-2 [&>*]:justify-center">
                      {payEnabled && (sim.voucher_variants?.length ?? 0) > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setPayError('');
                            setPayFor(sim);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm shadow-blue-600/30 transition"
                        >
                          <UiIcon name="card" className="w-4 h-4" />
                          Bayar Online
                        </button>
                      )}
                      {sim.purchase_url && !payEnabled && (
                        <a
                          href={sim.purchase_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700 font-semibold text-sm transition"
                        >
                          <UiIcon name="cart" className="w-4 h-4" />
                          Cara membeli
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openRedeem(sim)}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition ${
                          payEnabled && (sim.voucher_variants?.length ?? 0) > 0
                            ? 'border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/30'
                        }`}
                      >
                        <UiIcon name="ticket" className="w-4 h-4" />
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
                      className="sm:ml-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm shadow-blue-600/30 transition disabled:opacity-40 disabled:shadow-none"
                    >
                      {sim.active_session_id ? (
                        <>
                          <UiIcon name="play" className="w-4 h-4" /> Lanjutkan Ujian
                        </>
                      ) : sim.attempts_left === 0 ? (
                        <>
                          <UiIcon name="check" className="w-4 h-4" /> Kesempatan habis
                        </>
                      ) : sim.start_time_iso && now < new Date(sim.start_time_iso).getTime() ? (
                        <>
                          <UiIcon name="hourglass" className="w-4 h-4" /> Belum dimulai
                        </>
                      ) : (
                        <>
                          Mulai Try Out <UiIcon name="arrowRight" className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-gray-900 mb-4">
              <UiIcon name="trophy" className="w-5 h-5 text-amber-500" />
              Riwayat Try Out Saya
            </h3>
            {/* Tampilan kartu untuk HP */}
            <ul className="md:hidden divide-y divide-gray-100 -mx-1">
              {history.map((h) => (
                <li key={h.id}>
                  <Link to={`/simulasi/${h.id}/review`} className="flex items-center gap-3 px-1 py-3 active:bg-gray-50 rounded-xl">
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-gray-900 text-sm leading-snug line-clamp-2">{h.simulation_title}</div>
                      <div className="text-[11px] text-gray-400 mt-0.5">{h.finished_at}</div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                        <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-mono">
                          {h.score}/{h.passing_score}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">
                          Benar {h.correct_answers_count}/{h.total_questions}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md ${
                            h.is_passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {h.is_passed ? 'Lulus' : 'Belum lulus'}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 text-purple-600 text-xs font-bold">Bahas ›</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden md:block overflow-x-auto">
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
                          {h.is_passed ? 'Lulus' : 'Belum lulus'}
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
            <h3 className="flex items-center gap-2 text-lg font-black text-gray-900">
              <UiIcon name="ticket" className="w-5 h-5 text-blue-600" />
              Masukkan Kode Aktivasi
            </h3>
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
            {redeemError && (
              <p className="flex items-center gap-1.5 text-xs font-bold text-rose-600">
                <UiIcon name="warning" className="w-4 h-4" /> {redeemError}
              </p>
            )}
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
      {/* Pilih varian & bayar online */}
      {payFor && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-6 shadow-xl space-y-4"
          >
            <div>
              <h3 className="text-lg font-black text-slate-900">Bayar Online</h3>
              <p className="text-sm text-slate-600">
                Pilih paket untuk <strong>{payFor.title}</strong>. Akses aktif otomatis setelah pembayaran lunas.
              </p>
            </div>
            <div className="space-y-2">
              {(payFor.voucher_variants || []).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={payingVariant !== null}
                  onClick={() => startCheckout(v.id)}
                  className="w-full flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-200 hover:border-blue-400 p-4 text-left disabled:opacity-50"
                >
                  <span className="min-w-0">
                    <span className="block font-bold text-slate-900">{v.name}</span>
                    <span className="block text-xs text-slate-500">
                      {v.attempts ? `${v.attempts}x kesempatan mengerjakan` : 'Akses paket'}
                    </span>
                  </span>
                  <span className="shrink-0 px-3 py-2 rounded-xl bg-blue-600 text-white text-sm font-black">
                    {payingVariant === v.id ? 'Memproses...' : formatRupiah(v.price)}
                  </span>
                </button>
              ))}
            </div>
            {payError && (
              <p className="flex items-center gap-1.5 text-xs font-bold text-rose-600">
                <UiIcon name="warning" className="w-4 h-4" /> {payError}
              </p>
            )}
            <p className="text-[11px] text-slate-500">
              Ingin ganti metode pembayaran? Kembali ke halaman ini lalu klik <strong>Bayar Online</strong> lagi —
              pesanan lama yang belum dibayar akan batal otomatis.
            </p>
            <p className="text-[11px] text-slate-500">
              Pembayaran diproses aman oleh Midtrans: QRIS, transfer bank (VA), dan e-wallet. Dengan membayar Anda
              menyetujui{' '}
              <Link to="/syarat-ketentuan" target="_blank" className="font-semibold underline">
                Syarat &amp; Ketentuan
              </Link>{' '}
              dan{' '}
              <Link to="/kebijakan-refund" target="_blank" className="font-semibold underline">
                Kebijakan Refund
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={() => setPayFor(null)}
              disabled={payingVariant !== null}
              className="w-full py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-700"
            >
              Batal
            </button>
          </div>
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
  let tone: 'green' | 'red' | 'blue' = 'green';
  if (start !== null && now < start) {
    label = `Dimulai ${formatLocal(sim.start_time_iso as string)}`;
    value = formatCountdown(start - now);
    cls = 'text-blue-700 tabular-nums';
    tone = 'blue';
  } else if (end !== null && now > end) {
    label = 'Status jadwal';
    value = 'Sudah selesai';
    cls = 'text-rose-600';
    tone = 'red';
  } else if (end !== null) {
    label = `Ditutup ${formatLocal(sim.end_time_iso as string)}`;
    value = `Sisa ${formatCountdown(end - now)}`;
    cls = 'text-emerald-700 tabular-nums';
  } else {
    label = 'Status jadwal';
    value = sim.is_open ? 'Terbuka' : 'Ditutup';
    cls = sim.is_open ? 'text-emerald-600' : 'text-rose-600';
    tone = sim.is_open ? 'green' : 'red';
  }
  return (
    <div>
      <span className="text-gray-500 block">{label}</span>
      <strong className={`inline-flex items-center gap-1.5 ${cls}`}>
        <StatusDot tone={tone} />
        {value}
      </strong>
    </div>
  );
}

function AccessBadge({ sim }: { sim: SimulationCatalogItem }) {
  const base = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold';
  switch (sim.access_status) {
    case 'active':
      if (!sim.active_session_id && sim.attempts_left === 0) {
        return <span className={`${base} bg-amber-50 text-amber-700 ring-1 ring-amber-200`}>Kuota habis</span>;
      }
      return (
        <span className={`${base} bg-emerald-100 text-emerald-800`} title={sim.access_expires_at ?? undefined}>
          {sim.access_days_left !== null && sim.access_days_left !== undefined
            ? <><UiIcon name="checkCircle" className="w-3.5 h-3.5" /> Aktif · {sim.access_days_left} hari lagi</>
            : <><UiIcon name="checkCircle" className="w-3.5 h-3.5" /> Akses aktif</>}
        </span>
      );
    case 'expired':
      return <span className={`${base} bg-rose-50 text-rose-700 ring-1 ring-rose-200`}><UiIcon name="hourglass" className="w-3.5 h-3.5" /> Masa aktif habis</span>;
    case 'locked':
      return (
        <span className={`${base} bg-white text-slate-900 ring-1 ring-slate-200 shadow-sm`}>
          <UiIcon name="lock" className="w-3.5 h-3.5 text-blue-600" />
          <span className="font-bold">{sim.price_label && sim.price_label !== 'Gratis' ? sim.price_label : 'Berbayar'}</span>
        </span>
      );
    default:
      return <span className={`${base} bg-emerald-100 text-emerald-800`}>{sim.price_label || 'Gratis'}</span>;
  }
}
