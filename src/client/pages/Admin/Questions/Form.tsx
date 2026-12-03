import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import type { CategoryItem, QuestionFull } from '../../../../shared/types';

export default function AdminQuestionForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [categoryId, setCategoryId] = useState<number>(1);
  const [questionText, setQuestionText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [questionType, setQuestionType] = useState<'single' | 'multiple'>('single');
  const [options, setOptions] = useState<string[]>(['', '', '', '', '']);
  const [correctAnswers, setCorrectAnswers] = useState<string[]>([]);
  const [points, setPoints] = useState(10);
  const [explanation, setExplanation] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      apiFetch<{ question: QuestionFull; categories: CategoryItem[] }>(`/api/admin/questions/${id}`).then((res) => {
        setCategories(res.categories);
        const q = res.question;
        setCategoryId(q.category_id || res.categories[0]?.id || 1);
        setQuestionText(q.question_text);
        setImageUrl(q.image_url || '');
        setQuestionType(q.question_type);
        setOptions(
          q.options.map((o) => (typeof o === 'object' && o !== null ? o.text || o.value || '' : String(o)))
        );
        setCorrectAnswers(q.correct_answers || []);
        setPoints(q.points || 10);
        setExplanation(q.explanation || '');
      });
    } else {
      apiFetch<{ categories: CategoryItem[] }>('/api/admin/questions').then((res) => {
        setCategories(res.categories);
        if (res.categories[0]) setCategoryId(res.categories[0].id);
      });
    }
  }, [id, isEdit]);

  const toggleCorrect = (optVal: string) => {
    if (!optVal.trim()) return;
    if (questionType === 'single') {
      setCorrectAnswers([optVal]);
    } else {
      setCorrectAnswers((prev) =>
        prev.includes(optVal) ? prev.filter((a) => a !== optVal) : [...prev, optVal]
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    const cleanedOpts = options.map((o) => o.trim()).filter(Boolean);
    try {
      await apiFetch(isEdit ? `/api/admin/questions/${id}` : '/api/admin/questions', {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify({
          category_id: categoryId,
          question_text: questionText,
          image_url: imageUrl || null,
          question_type: questionType,
          options: cleanedOpts,
          correct_answers: correctAnswers.filter((a) => cleanedOpts.includes(a)),
          points,
          explanation: explanation || null,
        }),
      });
      navigate('/admin/questions');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal menyimpan soal.');
      setSaving(false);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-xl text-gray-900">
            {isEdit ? `✏️ Edit Soal CBT #${id}` : '➕ Tambah Soal CBT Baru'}
          </h2>
          <Link to="/admin/questions" className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-700">
            ⬅️ Kembali
          </Link>
        </div>
      }
    >
      <div className="py-10 max-w-3xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border p-6 space-y-5">
          {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-sm font-bold">⚠️ {error}</div>}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Kategori</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(Number(e.target.value))}
              className="w-full rounded-xl border-gray-300"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Teks Soal *</label>
            <textarea
              rows={4}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="w-full rounded-xl border-gray-300"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">URL Gambar (Opsional)</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="/images/figural/figural_1.svg atau https://..."
              className="w-full rounded-xl border-gray-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Tipe Jawaban</label>
              <select
                value={questionType}
                onChange={(e) => {
                  setQuestionType(e.target.value as 'single' | 'multiple');
                  setCorrectAnswers([]);
                }}
                className="w-full rounded-xl border-gray-300"
              >
                <option value="single">Single Choice (1 Benar)</option>
                <option value="multiple">Multiple Choice (&gt;1 Benar)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Poin</label>
              <input
                type="number"
                value={points}
                onChange={(e) => setPoints(Number(e.target.value))}
                className="w-full rounded-xl border-gray-300"
                min={1}
              />
            </div>
          </div>

          <div className="space-y-2.5 border-t pt-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-gray-700">Opsi Jawaban (Centang kunci benar di kanan)</label>
              <button
                type="button"
                onClick={() => setOptions([...options, ''])}
                className="text-xs font-bold text-indigo-600 hover:underline"
              >
                + Tambah Opsi
              </button>
            </div>
            {options.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="font-bold w-6 text-gray-500">{String.fromCharCode(65 + idx)}.</span>
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => {
                    const oldVal = options[idx];
                    const nextVal = e.target.value;
                    setOptions(options.map((o, i) => (i === idx ? nextVal : o)));
                    if (correctAnswers.includes(oldVal)) {
                      setCorrectAnswers(correctAnswers.map((a) => (a === oldVal ? nextVal : a)));
                    }
                  }}
                  className="flex-1 rounded-xl border-gray-300 text-sm"
                />
                <input
                  type={questionType === 'single' ? 'radio' : 'checkbox'}
                  name="correct_option"
                  checked={Boolean(opt.trim()) && correctAnswers.includes(opt)}
                  onChange={() => toggleCorrect(opt)}
                  className="h-5 w-5 text-emerald-600"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Pembahasan</label>
            <textarea
              rows={3}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full rounded-xl border-gray-300 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Link to="/admin/questions" className="px-4 py-2.5 rounded-xl border text-sm font-bold text-gray-600">
              Batal
            </Link>
            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm">
              {saving ? 'Menyimpan...' : '💾 Simpan Soal'}
            </button>
          </div>
        </form>
      </div>
    </AuthenticatedLayout>
  );
}
