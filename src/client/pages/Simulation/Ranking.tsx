import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../lib/api';
import { formatWib } from '../../../shared/datetime';

interface RankRow {
  rank: number;
  name: string;
  is_me: boolean;
  score: number;
  subtest_scores: Record<string, number>;
  passed_threshold: boolean;
  duration_minutes: number;
  /** Berapa kali peserta ini mengerjakan paket (skor yang dihitung = terbaik). */
  attempts: number;
}
interface RankingResponse {
  simulation: {
    id: number;
    title: string;
    passing_score: number;
    start_time: string | null;
    end_time: string | null;
    is_final: boolean;
  };
  subtests: { subtest: string; max_score: number; passing_grade: number }[];
  participants: number;
  me: (RankRow & { better_than_percent: number | null }) | null;
  top: RankRow[];
}

const fmt = (iso: string) => formatWib(iso);

export default function SimulationRanking() {
  const { simulationId } = useParams();
  const [data, setData] = useState<RankingResponse | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch<RankingResponse>(`/api/simulations/paket/${simulationId}/ranking`)
      .then(setData)
      .catch((err) => setError(err instanceof ApiError ? err.message : 'Gagal memuat ranking.'));
  }, [simulationId]);

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="font-extrabold text-xl text-gray-900">🏆 Ranking Nasional</h2>
        {data && <p className="text-sm text-gray-500">{data.simulation.title}</p>}
      </div>
      <Link to="/simulasi" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700">
        ⬅️ Try Out
      </Link>
    </div>
  );

  if (!data) {
    return (
      <AuthenticatedLayout header={header}>
        <div className="py-12 max-w-xl mx-auto px-4 text-center text-gray-600 font-semibold">
          {error ? (
            <div className="bg-white rounded-2xl border p-8 space-y-3">
              <div className="text-3xl" aria-hidden="true">
                🏆
              </div>
              <p>{error}</p>
              <Link to="/simulasi" className="inline-block text-purple-700 font-bold hover:underline">
                Ke daftar paket →
              </Link>
            </div>
          ) : (
            'Memuat ranking...'
          )}
        </div>
      </AuthenticatedLayout>
    );
  }

  const { me, top, subtests } = data;
  const meInTop = me ? top.some((r) => r.is_me) : false;
  const rows = me && !meInTop ? [...top, me] : top;

  return (
    <AuthenticatedLayout header={header}>
      <div className="py-8 max-w-5xl mx-auto px-4 space-y-6">
        <div
          className={`rounded-2xl border p-4 text-sm ${
            data.simulation.is_final ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          {data.simulation.is_final ? (
            <>✅ Ranking final. Event selesai {data.simulation.end_time ? fmt(data.simulation.end_time) : ''}.</>
          ) : (
            <>
              ⏳ Ranking <strong>sementara</strong>: masih bisa berubah selama event berlangsung
              {data.simulation.end_time ? ` (sampai ${fmt(data.simulation.end_time)})` : ''}.
            </>
          )}
        </div>

        {me && (
          <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 rounded-3xl p-6 text-white grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-xs uppercase font-bold text-indigo-200">Peringkat Anda</div>
              <div className="text-4xl font-black mt-1">#{me.rank}</div>
              <div className="text-xs text-indigo-200">dari {data.participants.toLocaleString('id-ID')} peserta</div>
            </div>
            <div>
              <div className="text-xs uppercase font-bold text-indigo-200">Skor terbaik</div>
              <div className="text-4xl font-black mt-1 text-amber-300">{me.score}</div>
              <div className="text-xs text-indigo-200">dari {me.attempts}x ujian</div>
            </div>
            <div>
              <div className="text-xs uppercase font-bold text-indigo-200">Mengungguli</div>
              <div className="text-4xl font-black mt-1">{me.better_than_percent === null ? '-' : `${me.better_than_percent}%`}</div>
              <div className="text-xs text-indigo-200">peserta lain</div>
            </div>
            <div>
              <div className="text-xs uppercase font-bold text-indigo-200">Ambang batas</div>
              <div className="text-lg font-black mt-3">{me.passed_threshold ? '✓ Lolos' : '✕ Belum lolos'}</div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
          <div className="p-5 pb-2">
            <h3 className="font-extrabold text-gray-900">Top {Math.min(top.length, 50)} peserta</h3>
            <p className="text-xs text-gray-500">
              Urutan: skor terbaik tiap peserta, lalu waktu pengerjaan tercepat. Kolom "Ujian" = berapa kali peserta
              mengerjakan paket ini. Nama peserta lain disamarkan.
              {subtests.length > 0 &&
                ` Ambang batas: ${subtests.map((s) => `${s.subtest} ${s.passing_grade}`).join(', ')}.`}
            </p>
          </div>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-y text-xs uppercase text-gray-500">
                <th className="py-2.5 px-4 text-center">#</th>
                <th className="py-2.5 px-4">Peserta</th>
                {subtests.map((s) => (
                  <th key={s.subtest} className="py-2.5 px-4 text-center">
                    {s.subtest}
                  </th>
                ))}
                <th className="py-2.5 px-4 text-center">Total</th>
                <th className="py-2.5 px-4 text-center">Ambang</th>
                <th className="py-2.5 px-4 text-center">Waktu</th>
                <th className="py-2.5 px-4 text-center">Ujian</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((r, i) => (
                <tr key={`${r.rank}-${i}`} className={r.is_me ? 'bg-purple-50 font-bold' : undefined}>
                  <td className="py-2.5 px-4 text-center font-black text-gray-900 tabular-nums">
                    {r.rank <= 3 ? ['🥇', '🥈', '🥉'][r.rank - 1] : r.rank}
                  </td>
                  <td className="py-2.5 px-4 text-gray-900">
                    {!meInTop && r.is_me && i === rows.length - 1 && <span className="text-gray-400 mr-1">⋯</span>}
                    {r.name}
                  </td>
                  {subtests.map((s) => {
                    const v = r.subtest_scores[s.subtest] ?? 0;
                    return (
                      <td key={s.subtest} className="py-2.5 px-4 text-center tabular-nums">
                        <span className={v >= s.passing_grade ? 'text-gray-900' : 'text-gray-400'}>{v}</span>
                      </td>
                    );
                  })}
                  <td className="py-2.5 px-4 text-center font-black text-gray-900 tabular-nums">{r.score}</td>
                  <td className="py-2.5 px-4 text-center text-xs">
                    {r.passed_threshold ? (
                      <span className="font-bold text-emerald-700">✓ Lolos</span>
                    ) : (
                      <span className="text-gray-500">Belum</span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-center text-xs text-gray-600 tabular-nums">{r.duration_minutes} mnt</td>
                  <td className="py-2.5 px-4 text-center text-xs tabular-nums">
                    <span className={r.attempts > 1 ? 'font-bold text-amber-700' : 'text-gray-600'}>{r.attempts}x</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {subtests.length > 0 && (
            <p className="px-5 py-3 text-xs text-gray-500 border-t">Nilai abu-abu = di bawah ambang batas subtes tersebut.</p>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
