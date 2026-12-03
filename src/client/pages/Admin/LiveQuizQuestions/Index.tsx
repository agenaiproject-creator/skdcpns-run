import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch } from '../../../lib/api';
import type { LiveQuizQuestionItem } from '../../../../shared/types';

const BADGES = [
  { bg: 'bg-rose-600 text-white', shape: '▲' },
  { bg: 'bg-blue-600 text-white', shape: '◆' },
  { bg: 'bg-amber-500 text-white', shape: '●' },
  { bg: 'bg-emerald-600 text-white', shape: '■' },
];

export default function AdminLiveQuizQuestionsIndex() {
  const [questions, setQuestions] = useState<LiveQuizQuestionItem[]>([]);
  const [topics, setTopics] = useState<{ name: string; count: number }[]>([]);
  const [selectedTopic, setSelectedTopic] = useState('ALL');
  const [search, setSearch] = useState('');

  const load = () => {
    apiFetch<{ questions: LiveQuizQuestionItem[]; topics: { name: string; count: number }[] }>(
      '/api/admin/live-quiz-questions'
    ).then((res) => {
      setQuestions(res.questions);
      setTopics(res.topics);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(
    () =>
      questions.filter((q) => {
        const mt = selectedTopic === 'ALL' || (q.topic || 'Umum') === selectedTopic;
        const ms = !search.trim() || q.question_text.toLowerCase().includes(search.toLowerCase());
        return mt && ms;
      }),
    [questions, selectedTopic, search]
  );

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus soal ini dari Bank Soal Kahoot?')) return;
    await apiFetch(`/api/admin/live-quiz-questions/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">🎨 Bank Soal Khusus Live Quiz (Kahoot)</h2>
            <p className="text-sm text-gray-500">Terpisah dari Bank Soal CBT dan tersimpan permanen untuk event selanjutnya.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/admin/live-quiz/create" className="px-4 py-2.5 bg-indigo-50 text-indigo-700 font-bold text-sm rounded-xl border border-indigo-200">
              ⚡ Buat Event
            </Link>
            <Link to="/admin/live-quiz-questions/create" className="px-5 py-2.5 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-bold text-sm rounded-xl shadow">
              ➕ Buat Soal Kahoot Baru
            </Link>
          </div>
        </div>
      }
    >
      <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white rounded-2xl border p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedTopic('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                selectedTopic === 'ALL' ? 'bg-fuchsia-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              Semua ({questions.length})
            </button>
            {topics.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setSelectedTopic(t.name)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                  selectedTopic === t.name ? 'bg-fuchsia-600 text-white' : 'bg-indigo-50 text-indigo-800'
                }`}
              >
                🏷️ {t.name} ({t.count})
              </button>
            ))}
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Cari pertanyaan..."
            className="rounded-xl border-gray-300 text-sm md:w-64"
          />
        </div>

        <div className="space-y-4">
          {filtered.map((q, idx) => (
            <div key={q.id} className="bg-white rounded-2xl border p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-fuchsia-100 text-fuchsia-900 font-extrabold text-xs">
                    🏷️ {q.topic}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs">
                    ⏱️ {q.time_limit}s
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link to={`/admin/live-quiz-questions/${q.id}/edit`} className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 font-bold text-xs border border-amber-200">
                    ✏️ Edit
                  </Link>
                  <button type="button" onClick={() => handleDelete(q.id)} className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs border border-rose-200">
                    🗑️ Hapus
                  </button>
                </div>
              </div>
              <h4 className="font-extrabold text-gray-900">{idx + 1}. {q.question_text}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {q.options.map((opt, oIdx) => {
                  const b = BADGES[oIdx % BADGES.length];
                  const isCorr = q.correct_answers.includes(opt.key);
                  return (
                    <div key={oIdx} className={`p-3 rounded-xl border-2 flex items-center justify-between gap-2 ${isCorr ? 'border-emerald-500 bg-emerald-50' : 'border-gray-100 bg-gray-50'}`}>
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs shrink-0 ${b.bg}`}>{b.shape}</span>
                        <span className="text-sm font-bold truncate">{opt.text}</span>
                      </div>
                      {isCorr && <span className="text-xs font-black text-emerald-700">✓</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
