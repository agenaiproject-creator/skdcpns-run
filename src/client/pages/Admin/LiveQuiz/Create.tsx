import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';

const KAHOOT_CARDS = [
  { key: 'A', bg: 'bg-rose-600', shape: '▲', placeholder: 'Opsi Merah (A)...' },
  { key: 'B', bg: 'bg-blue-600', shape: '◆', placeholder: 'Opsi Biru (B)...' },
  { key: 'C', bg: 'bg-amber-500', shape: '●', placeholder: 'Opsi Kuning (C)...' },
  { key: 'D', bg: 'bg-emerald-600', shape: '■', placeholder: 'Opsi Hijau (D)...' },
];

interface MetaQuestion {
  id: number;
  topic: string;
  question_text: string;
  question_type: string;
  time_limit: number;
}

export default function AdminLiveQuizCreate() {
  const navigate = useNavigate();
  const [topics, setTopics] = useState<{ name: string; questions_count: number }[]>([]);
  const [questions, setQuestions] = useState<MetaQuestion[]>([]);

  const [title, setTitle] = useState('');
  const [timePerQuestion, setTimePerQuestion] = useState(20);
  const [selectionMode, setSelectionMode] = useState<'manual' | 'topic'>('manual');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [topicComp, setTopicComp] = useState<Record<string, number>>({});
  const [randomize, setRandomize] = useState(true);
  const [search, setSearch] = useState('');
  const [filterTopic, setFilterTopic] = useState('all');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Modal Tambah Soal Cepat (tersimpan permanen ke Bank Soal Kahoot)
  const [showQuick, setShowQuick] = useState(false);
  const [quickSaving, setQuickSaving] = useState(false);
  const [quickForm, setQuickForm] = useState({
    topic: 'Event Seru',
    question_text: '',
    question_type: 'single' as const,
    options: [
      { key: 'A', text: '' },
      { key: 'B', text: '' },
      { key: 'C', text: '' },
      { key: 'D', text: '' },
    ],
    correct_answers: ['A'],
    time_limit: 20,
    explanation: '',
  });

  useEffect(() => {
    apiFetch<{ topics: { name: string; questions_count: number }[]; questions: MetaQuestion[] }>(
      '/api/admin/live-quiz-meta'
    ).then((res) => {
      setTopics(res.topics);
      setQuestions(res.questions);
      setSelectedIds(res.questions.map((q) => q.id));
      const comp: Record<string, number> = {};
      res.topics.forEach((t) => (comp[t.name] = t.questions_count));
      setTopicComp(comp);
      if (res.topics[0]) setQuickForm((p) => ({ ...p, topic: res.topics[0].name }));
    });
  }, []);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      const mTopic = filterTopic === 'all' || q.topic === filterTopic;
      const mSearch = !search.trim() || q.question_text.toLowerCase().includes(search.toLowerCase());
      return mTopic && mSearch;
    });
  }, [questions, filterTopic, search]);

  const handleQuickSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuickSaving(true);
    try {
      const res = await apiFetch<{ question: MetaQuestion }>('/api/admin/live-quiz-questions', {
        method: 'POST',
        body: JSON.stringify(quickForm),
      });
      const newQ = res.question;
      setQuestions((prev) => [newQ, ...prev]);
      setSelectedIds((prev) => [...prev, newQ.id]);
      setTopics((prev) => {
        const found = prev.find((t) => t.name === newQ.topic);
        return found
          ? prev.map((t) => (t.name === newQ.topic ? { ...t, questions_count: t.questions_count + 1 } : t))
          : [...prev, { name: newQ.topic, questions_count: 1 }];
      });
      setQuickForm((p) => ({
        ...p,
        question_text: '',
        explanation: '',
        options: [
          { key: 'A', text: '' },
          { key: 'B', text: '' },
          { key: 'C', text: '' },
          { key: 'D', text: '' },
        ],
      }));
      setShowQuick(false);
    } finally {
      setQuickSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await apiFetch<{ room_id: number }>('/api/admin/live-quiz', {
        method: 'POST',
        body: JSON.stringify({
          title,
          time_per_question: timePerQuestion,
          selection_mode: selectionMode,
          question_ids: selectedIds,
          topic_composition: topicComp,
          randomize_questions: randomize,
        }),
      });
      navigate(`/admin/live-quiz/${res.room_id}/host`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal membuat event.');
      setSubmitting(false);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-2xl text-gray-900">⚡ Buat Event / Room Live Quiz Baru</h2>
          <Link to="/admin/live-quiz" className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-700">
            ⬅️ Kembali
          </Link>
        </div>
      }
    >
      <div className="py-10 max-w-5xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-4 rounded-xl bg-rose-50 text-rose-700 font-bold text-sm">⚠️ {error}</div>}

          <div className="bg-white rounded-2xl border p-6 space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Judul Event Live Quiz *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Kuis Cepat Tepat Batch 2"
                className="w-full rounded-xl border-gray-300 font-semibold"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Waktu per Soal</label>
                <select
                  value={timePerQuestion}
                  onChange={(e) => setTimePerQuestion(Number(e.target.value))}
                  className="w-full rounded-xl border-gray-300"
                >
                  {[10, 15, 20, 30, 45, 60].map((v) => (
                    <option key={v} value={v}>{v} Detik</option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={randomize}
                  onChange={(e) => setRandomize(e.target.checked)}
                  className="rounded text-fuchsia-600"
                />
                <span className="font-bold text-sm text-fuchsia-900">Acak Urutan Soal</span>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-2xl border p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
              <h3 className="font-extrabold text-lg">🎨 Pilih Soal dari Bank Soal Kahoot</h3>
              <button
                type="button"
                onClick={() => setShowQuick(true)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
              >
                ➕ Tambah Soal Baru ke Bank Soal
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectionMode('manual')}
                className={`p-3.5 rounded-xl border-2 text-left text-sm font-extrabold ${
                  selectionMode === 'manual' ? 'border-fuchsia-600 bg-fuchsia-50' : 'border-gray-200'
                }`}
              >
                ✅ Pilih Manual ({selectedIds.length} Terpilih)
              </button>
              <button
                type="button"
                onClick={() => setSelectionMode('topic')}
                className={`p-3.5 rounded-xl border-2 text-left text-sm font-extrabold ${
                  selectionMode === 'topic' ? 'border-fuchsia-600 bg-fuchsia-50' : 'border-gray-200'
                }`}
              >
                🏷️ Otomatis per Topik
              </button>
            </div>

            {selectionMode === 'manual' ? (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="🔍 Cari soal..."
                    className="flex-1 rounded-xl border-gray-300 text-sm"
                  />
                  <select
                    value={filterTopic}
                    onChange={(e) => setFilterTopic(e.target.value)}
                    className="rounded-xl border-gray-300 text-sm"
                  >
                    <option value="all">Semua Topik</option>
                    {topics.map((t) => (
                      <option key={t.name} value={t.name}>{t.name} ({t.questions_count})</option>
                    ))}
                  </select>
                </div>

                <div className="max-h-80 overflow-y-auto border rounded-xl divide-y">
                  {filtered.map((q) => {
                    const checked = selectedIds.includes(q.id);
                    return (
                      <label key={q.id} className="flex items-start gap-3 p-3 cursor-pointer hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSelectedIds((prev) =>
                              prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]
                            )
                          }
                          className="mt-1 rounded text-fuchsia-600"
                        />
                        <div>
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-fuchsia-100 text-fuchsia-800">
                            {q.topic}
                          </span>
                          <p className="text-sm font-semibold text-gray-800 mt-0.5">{q.question_text}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {topics.map((t) => (
                  <div key={t.name} className="p-4 border rounded-xl flex items-center justify-between">
                    <div>
                      <div className="font-bold">🏷️ {t.name}</div>
                      <div className="text-xs text-gray-500">Tersedia: {t.questions_count}</div>
                    </div>
                    <input
                      type="number"
                      min={0}
                      max={t.questions_count}
                      value={topicComp[t.name] ?? 0}
                      onChange={(e) => setTopicComp({ ...topicComp, [t.name]: Number(e.target.value) })}
                      className="w-20 text-center font-bold rounded-xl border-gray-300"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-black shadow-lg"
            >
              {submitting ? 'Membuat Room...' : '🚀 Luncurkan Event & Buka Layar Host'}
            </button>
          </div>
        </form>
      </div>

      {showQuick && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-black text-lg">➕ Buat Soal Kahoot Baru (Tersimpan ke Bank Soal)</h3>
              <button type="button" onClick={() => setShowQuick(false)} className="font-black text-gray-400">✕</button>
            </div>
            <form onSubmit={handleQuickSave} className="space-y-4">
              <input
                type="text"
                value={quickForm.topic}
                onChange={(e) => setQuickForm({ ...quickForm, topic: e.target.value })}
                placeholder="Topik Event..."
                className="w-full rounded-xl border-gray-300 text-sm font-bold"
                required
              />
              <textarea
                rows={2}
                value={quickForm.question_text}
                onChange={(e) => setQuickForm({ ...quickForm, question_text: e.target.value })}
                placeholder="Teks Pertanyaan..."
                className="w-full rounded-xl border-gray-300 text-sm font-bold"
                required
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {quickForm.options.map((opt, idx) => {
                  const card = KAHOOT_CARDS[idx];
                  const isCorr = quickForm.correct_answers.includes(opt.key);
                  return (
                    <div key={opt.key} className={`${card.bg} rounded-xl p-2.5 flex items-center gap-2 text-white`}>
                      <span className="font-black">{card.shape}</span>
                      <input
                        type="text"
                        value={opt.text}
                        onChange={(e) => {
                          const opts = quickForm.options.map((o, i) => (i === idx ? { ...o, text: e.target.value } : o));
                          setQuickForm({ ...quickForm, options: opts });
                        }}
                        placeholder={card.placeholder}
                        className="flex-1 rounded-lg border-0 text-slate-900 text-xs font-bold py-2 px-2"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setQuickForm({ ...quickForm, correct_answers: [opt.key] })}
                        className={`w-8 h-8 rounded-full border-2 font-black text-xs ${isCorr ? 'bg-emerald-500 border-white' : 'bg-black/20 border-white/50 text-transparent'}`}
                      >
                        ✓
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowQuick(false)} className="px-4 py-2 rounded-xl border text-xs font-bold">Batal</button>
                <button type="submit" disabled={quickSaving} className="px-5 py-2 rounded-xl bg-fuchsia-600 text-white text-xs font-black">
                  {quickSaving ? 'Menyimpan...' : '💾 Simpan & Pilih'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AuthenticatedLayout>
  );
}
