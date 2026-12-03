import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import type { LiveQuizQuestionItem } from '../../../../shared/types';

const KAHOOT_CARDS = [
  { key: 'A', bg: 'bg-rose-600', border: 'border-rose-800', shape: '▲', placeholder: 'Opsi Merah (A)...' },
  { key: 'B', bg: 'bg-blue-600', border: 'border-blue-800', shape: '◆', placeholder: 'Opsi Biru (B)...' },
  { key: 'C', bg: 'bg-amber-500', border: 'border-amber-700', shape: '●', placeholder: 'Opsi Kuning (C)...' },
  { key: 'D', bg: 'bg-emerald-600', border: 'border-emerald-800', shape: '■', placeholder: 'Opsi Hijau (D)...' },
];

export default function AdminLiveQuizQuestionForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [topic, setTopic] = useState('Trivia Nusantara & Dunia');
  const [questionText, setQuestionText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [questionType, setQuestionType] = useState<'single' | 'multiple' | 'true_false'>('single');
  const [options, setOptions] = useState([
    { key: 'A', text: '' },
    { key: 'B', text: '' },
    { key: 'C', text: '' },
    { key: 'D', text: '' },
  ]);
  const [correctAnswers, setCorrectAnswers] = useState<string[]>(['A']);
  const [timeLimit, setTimeLimit] = useState(20);
  const [explanation, setExplanation] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    apiFetch<{ question: LiveQuizQuestionItem }>(`/api/admin/live-quiz-questions/${id}`).then((res) => {
      const q = res.question;
      setTopic(q.topic || 'Umum');
      setQuestionText(q.question_text);
      setImageUrl(q.image_url || '');
      setQuestionType(q.question_type);
      setOptions(q.options);
      setCorrectAnswers(q.correct_answers);
      setTimeLimit(q.time_limit || 20);
      setExplanation(q.explanation || '');
    });
  }, [id, isEdit]);

  const changeType = (t: 'single' | 'multiple' | 'true_false') => {
    setQuestionType(t);
    if (t === 'true_false') {
      setOptions([
        { key: 'A', text: 'BENAR' },
        { key: 'B', text: 'SALAH' },
      ]);
      setCorrectAnswers(['A']);
    } else if (options.length === 2) {
      setOptions([
        { key: 'A', text: '' },
        { key: 'B', text: '' },
        { key: 'C', text: '' },
        { key: 'D', text: '' },
      ]);
      setCorrectAnswers(['A']);
    }
  };

  const toggleCorrect = (key: string) => {
    if (questionType === 'multiple') {
      setCorrectAnswers((prev) =>
        prev.includes(key) ? (prev.length > 1 ? prev.filter((k) => k !== key) : prev) : [...prev, key]
      );
    } else {
      setCorrectAnswers([key]);
    }
  };

  const submit = async (e: React.FormEvent, saveAndNew = false) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      await apiFetch(isEdit ? `/api/admin/live-quiz-questions/${id}` : '/api/admin/live-quiz-questions', {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify({
          topic,
          question_text: questionText,
          image_url: imageUrl || null,
          question_type: questionType,
          options,
          correct_answers: correctAnswers,
          time_limit: timeLimit,
          explanation: explanation || null,
        }),
      });
      if (saveAndNew) {
        setQuestionText('');
        setImageUrl('');
        setExplanation('');
        if (questionType !== 'true_false') {
          setOptions([
            { key: 'A', text: '' },
            { key: 'B', text: '' },
            { key: 'C', text: '' },
            { key: 'D', text: '' },
          ]);
        }
        setMsg('✅ Soal tersimpan ke Bank Soal Kahoot! Silakan lanjut buat soal berikutnya.');
        setSaving(false);
      } else {
        navigate('/admin/live-quiz-questions');
      }
    } catch (err) {
      setMsg(`⚠️ ${err instanceof ApiError ? err.message : 'Gagal menyimpan soal.'}`);
      setSaving(false);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-2xl text-gray-900">
            {isEdit ? '✏️ Edit Soal Kahoot' : '🎨 Buat Soal Baru — Studio Kahoot'}
          </h2>
          <Link to="/admin/live-quiz-questions" className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-700">
            ⬅️ Kembali
          </Link>
        </div>
      }
    >
      <div className="py-10 max-w-5xl mx-auto px-4 space-y-6">
        {msg && <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 font-bold text-sm text-emerald-800">{msg}</div>}

        <form onSubmit={(e) => submit(e, false)} className="space-y-6">
          <div className="bg-white rounded-2xl border p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-black uppercase text-gray-600 mb-1">🏷️ Topik / Paket Event *</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border-gray-300 font-bold"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase text-gray-600 mb-1">⏱️ Default Timer</label>
                <select value={timeLimit} onChange={(e) => setTimeLimit(Number(e.target.value))} className="w-full rounded-xl border-gray-300 font-bold">
                  {[10, 15, 20, 30, 45, 60].map((v) => <option key={v} value={v}>{v} Detik</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {([
                ['single', '🎯 4 Warna (1 Benar)'],
                ['true_false', '☯️ Benar / Salah'],
                ['multiple', '☑️ Pilihan Kompleks'],
              ] as const).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => changeType(val)}
                  className={`p-3 rounded-xl border-2 font-extrabold text-xs sm:text-sm ${
                    questionType === val ? 'border-fuchsia-600 bg-fuchsia-50' : 'border-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950 rounded-3xl p-6 sm:p-8 space-y-5 text-white">
            <div className="bg-white text-slate-900 rounded-2xl p-5 space-y-3">
              <textarea
                rows={3}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Ketik pertanyaan kuis..."
                className="w-full text-lg font-black text-center rounded-xl border-gray-200"
                required
              />
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="URL Gambar Ilustrasi (opsional)"
                className="w-full text-sm rounded-xl border-gray-200"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {options.map((opt, idx) => {
                const card = KAHOOT_CARDS[idx % KAHOOT_CARDS.length];
                const isCorr = correctAnswers.includes(opt.key);
                return (
                  <div
                    key={opt.key}
                    className={`${card.bg} ${card.border} border-b-8 rounded-2xl p-4 flex items-center gap-3 ${
                      isCorr ? 'ring-4 ring-emerald-300' : 'opacity-90'
                    }`}
                  >
                    <span className="w-11 h-11 rounded-xl bg-black/25 flex items-center justify-center text-2xl font-black shrink-0">
                      {card.shape}
                    </span>
                    <input
                      type="text"
                      value={opt.text}
                      readOnly={questionType === 'true_false'}
                      onChange={(e) => setOptions(options.map((o, i) => (i === idx ? { ...o, text: e.target.value } : o)))}
                      placeholder={card.placeholder}
                      className="flex-1 bg-white text-slate-900 font-extrabold rounded-xl border-0 py-3 px-3"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => toggleCorrect(opt.key)}
                      className={`w-10 h-10 rounded-full border-4 font-black shrink-0 ${
                        isCorr ? 'bg-emerald-500 border-white text-white' : 'bg-black/20 border-white/50 text-transparent'
                      }`}
                    >
                      ✓
                    </button>
                  </div>
                );
              })}
            </div>

            <textarea
              rows={2}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="💡 Penjelasan / Fakta Menarik (opsional)..."
              className="w-full rounded-xl bg-white/95 text-slate-900 text-sm border-0"
            />
          </div>

          <div className="flex justify-end gap-3">
            {!isEdit && (
              <button
                type="button"
                disabled={saving}
                onClick={(e) => submit(e, true)}
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-extrabold text-sm"
              >
                💾 Simpan & Buat Lagi
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-black text-sm shadow-lg"
            >
              ✅ Simpan ke Bank Soal Kahoot
            </button>
          </div>
        </form>
      </div>
    </AuthenticatedLayout>
  );
}
