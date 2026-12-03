import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch } from '../../../lib/api';

interface LeaderboardRow {
  rank: number;
  user_id: number;
  user_name: string;
  user_email: string;
  score: number;
  is_passed: boolean;
  correct_answers_count: number;
  total_questions: number;
  duration_taken: string;
  finished_at: string;
}

export default function AdminSimulationLeaderboard() {
  const { id } = useParams();
  const [data, setData] = useState<{
    simulation: { title: string; passing_score: number; questions_count: number; duration_minutes: number };
    sessions: LeaderboardRow[];
  } | null>(null);

  useEffect(() => {
    apiFetch<{
      simulation: { title: string; passing_score: number; questions_count: number; duration_minutes: number };
      sessions: LeaderboardRow[];
    }>(`/api/admin/simulations/${id}`).then(setData);
  }, [id]);

  return (
    <AuthenticatedLayout
      header={
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">🏆 Leaderboard: {data?.simulation.title || '...'}</h2>
            {data && (
              <p className="text-xs text-gray-500">
                Passing Grade: {data.simulation.passing_score} • {data.simulation.questions_count} Soal • {data.simulation.duration_minutes} Menit
              </p>
            )}
          </div>
          <Link to="/admin/simulations" className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-700">
            ⬅️ Kembali
          </Link>
        </div>
      }
    >
      <div className="py-8 max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl border overflow-hidden">
          {!data || data.sessions.length === 0 ? (
            <div className="p-10 text-center text-gray-500">Belum ada peserta yang menyelesaikan simulasi ini.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 border-b text-xs uppercase text-gray-500">
                  <tr>
                    <th className="py-3 px-4">Rank</th>
                    <th className="py-3 px-4">Peserta</th>
                    <th className="py-3 px-4 text-center">Benar</th>
                    <th className="py-3 px-4 text-center">Durasi</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Skor</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.sessions.map((s) => (
                    <tr key={`${s.user_id}-${s.rank}`} className="hover:bg-gray-50">
                      <td className="py-3 px-4 font-black">#{s.rank}</td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-gray-900">{s.user_name}</div>
                        <div className="text-xs text-gray-400">{s.user_email}</div>
                      </td>
                      <td className="py-3 px-4 text-center font-bold">{s.correct_answers_count}/{s.total_questions}</td>
                      <td className="py-3 px-4 text-center text-xs text-gray-500">{s.duration_taken}</td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                            s.is_passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {s.is_passed ? '✅ LULUS' : '❌ TIDAK LULUS'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-black text-indigo-700 text-base">{s.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
