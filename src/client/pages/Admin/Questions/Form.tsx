import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import {
  getOptionLabelText,
  getSkdSubtestRule,
  SKD_SUBTEST_RULES,
} from '../../../../shared/skd';
import type { CategoryItem, QuestionFull } from '../../../../shared/types';

interface EditableOption {
  text: string;
  points: number;
}

const DEFAULT_TKP_POINTS = [5, 4, 3, 2, 1];

function createDefaultOptions(): EditableOption[] {
  return DEFAULT_TKP_POINTS.map((pts) => ({ text: '', points: pts }));
}

function normalizeToFiveTkpOptions(opts: EditableOption[], correctAnswers: string[]): EditableOption[] {
  const base = opts.slice(0, 5).map((o) => ({ ...o }));
  while (base.length < 5) {
    base.push({ text: '', points: 1 });
  }

  const ptsSet = new Set(base.map((o) => o.points));
  const alreadyValidScale =
    ptsSet.size === 5 && DEFAULT_TKP_POINTS.every((p) => ptsSet.has(p));

  if (alreadyValidScale) return base;

  // Jika soal TKP lama belum punya bobot per opsi, beri 5 pada kunci lama dan 4..1 pada sisanya
  const bestIdx = base.findIndex((o) => o.text.trim() && correctAnswers.includes(o.text.trim()));
  let nextLow = 4;
  return base.map((o, idx) => {
    if (bestIdx !== -1) {
      if (idx === bestIdx) return { ...o, points: 5 };
      const assigned = Math.max(1, nextLow);
      nextLow -= 1;
      return { ...o, points: assigned };
    }
    return { ...o, points: DEFAULT_TKP_POINTS[idx] };
  });
}

export default function AdminQuestionForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [categoryId, setCategoryId] = useState<number>(1);
  const [questionText, setQuestionText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [questionType, setQuestionType] = useState<'single' | 'multiple'>('single');
  const [options, setOptions] = useState<EditableOption[]>(createDefaultOptions);
  const [correctAnswers, setCorrectAnswers] = useState<string[]>([]);
  const [explanation, setExplanation] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === categoryId) || null,
    [categories, categoryId]
  );
  const subtestRule = useMemo(
    () => getSkdSubtestRule(selectedCategory?.name),
    [selectedCategory?.name]
  );
  const isTkp = subtestRule.isWeightedOptions;

  useEffect(() => {
    if (isEdit) {
      apiFetch<{ question: QuestionFull; categories: CategoryItem[] }>(`/api/admin/questions/${id}`).then((res) => {
        setCategories(res.categories);
        const q = res.question;
        const catId = q.category_id || res.categories[0]?.id || 1;
        setCategoryId(catId);
        setQuestionText(q.question_text);
        setImageUrl(q.image_url || '');
        setQuestionType(q.question_type);
        const loadedCorrect = q.correct_answers || [];
        setCorrectAnswers(loadedCorrect);

        const loadedOpts: EditableOption[] = q.options.map((o, idx) => ({
          text: getOptionLabelText(o),
          points:
            typeof o === 'object' && o !== null && typeof o.points === 'number'
              ? o.points
              : DEFAULT_TKP_POINTS[idx] ?? 1,
        }));

        const cat = res.categories.find((c) => c.id === catId);
        const rule = getSkdSubtestRule(cat?.name);
        if (rule.isWeightedOptions) {
          setQuestionType('single');
          setOptions(normalizeToFiveTkpOptions(loadedOpts, loadedCorrect));
        } else {
          setOptions(loadedOpts.length >= 2 ? loadedOpts : createDefaultOptions());
        }
        setExplanation(q.explanation || '');
      });
    } else {
      apiFetch<{ categories: CategoryItem[] }>('/api/admin/questions').then((res) => {
        setCategories(res.categories);
        if (res.categories[0]) {
          setCategoryId(res.categories[0].id);
        }
      });
    }
  }, [id, isEdit]);

  const handleCategoryChange = (nextCatId: number) => {
    setCategoryId(nextCatId);
    const nextCat = categories.find((c) => c.id === nextCatId);
    const nextRule = getSkdSubtestRule(nextCat?.name);
    if (nextRule.isWeightedOptions) {
      setQuestionType('single');
      setOptions((prev) => normalizeToFiveTkpOptions(prev, correctAnswers));
    }
  };

  const tkpScaleStatus = useMemo(() => {
    if (!isTkp) return { valid: true, missing: [] as number[], duplicates: [] as number[] };
    const counts = new Map<number, number>();
    options.slice(0, 5).forEach((o) => {
      counts.set(o.points, (counts.get(o.points) || 0) + 1);
    });
    const missing = DEFAULT_TKP_POINTS.filter((p) => !counts.has(p));
    const duplicates = DEFAULT_TKP_POINTS.filter((p) => (counts.get(p) || 0) > 1);
    return {
      valid: options.length === 5 && missing.length === 0 && duplicates.length === 0,
      missing,
      duplicates,
    };
  }, [isTkp, options]);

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

    if (isTkp) {
      const tkpOpts = options.slice(0, 5).map((o) => ({ text: o.text.trim(), points: o.points }));
      if (tkpOpts.some((o) => !o.text)) {
        setError('Soal TKP wajib mengisi teks untuk kelima opsi jawaban (A–E).');
        return;
      }
      if (!tkpScaleStatus.valid) {
        setError('Skala poin TKP harus memakai nilai 1, 2, 3, 4, dan 5 masing-masing tepat satu kali.');
        return;
      }
      const best = tkpOpts.find((o) => o.points === 5)!;
      setSaving(true);
      try {
        await apiFetch(isEdit ? `/api/admin/questions/${id}` : '/api/admin/questions', {
          method: isEdit ? 'PUT' : 'POST',
          body: JSON.stringify({
            category_id: categoryId,
            question_text: questionText,
            image_url: imageUrl || null,
            question_type: 'single',
            options: tkpOpts,
            correct_answers: [best.text],
            points: 5,
            explanation: explanation || null,
          }),
        });
        navigate('/admin/questions');
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Gagal menyimpan soal TKP.');
        setSaving(false);
      }
      return;
    }

    const cleanedOpts = options.map((o) => o.text.trim()).filter(Boolean);
    const cleanedCorrect = correctAnswers.map((a) => a.trim()).filter((a) => cleanedOpts.includes(a));
    if (cleanedOpts.length < 2) {
      setError('Isi minimal 2 opsi jawaban.');
      return;
    }
    if (cleanedCorrect.length < 1) {
      setError('Pilih minimal 1 kunci jawaban benar.');
      return;
    }

    setSaving(true);
    try {
      await apiFetch(isEdit ? `/api/admin/questions/${id}` : '/api/admin/questions', {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify({
          category_id: categoryId,
          question_text: questionText,
          image_url: imageUrl || null,
          question_type: questionType,
          options: cleanedOpts,
          correct_answers: cleanedCorrect,
          points: 5,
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
            {isEdit ? `✏️ Edit Soal SKD #${id}` : '➕ Tambah Soal SKD Baru'}
          </h2>
          <Link to="/admin/questions" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700">
            ⬅️ Kembali
          </Link>
        </div>
      }
    >
      <div className="py-10 max-w-3xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border p-6 space-y-5 shadow-sm">
          {error && <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold">⚠️ {error}</div>}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Kategori Subtes SKD</label>
            <select
              value={categoryId}
              onChange={(e) => handleCategoryChange(Number(e.target.value))}
              className="w-full rounded-xl border-gray-300 font-semibold"
            >
              {categories.map((c) => {
                const rule = getSkdSubtestRule(c.name);
                return (
                  <option key={c.id} value={c.id}>
                    [{rule.subtest}] {c.name}
                  </option>
                );
              })}
            </select>

            {/* Info Rincian Skala Poin SKD */}
            <div
              className={`mt-3 p-3.5 rounded-xl border text-xs space-y-1.5 ${
                isTkp
                  ? 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-950'
                  : subtestRule.subtest === 'TWK'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-indigo-50 border-indigo-200 text-indigo-950'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-black uppercase tracking-wider">
                  📏 Skala Aktif: {subtestRule.label}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/80 font-black text-[11px]">
                  Maks {subtestRule.maxPointsPerQuestion} Poin/Soal
                </span>
              </div>
              <p className="font-semibold">{subtestRule.scoringSummary}</p>
              <div className="pt-1 border-t border-black/10 grid grid-cols-1 sm:grid-cols-3 gap-1 text-[11px] opacity-80">
                <span>• TWK ({SKD_SUBTEST_RULES.TWK.targetQuestions} soal): 5 / 0 (maks 150)</span>
                <span>• TIU ({SKD_SUBTEST_RULES.TIU.targetQuestions} soal): 5 / 0 (maks 175)</span>
                <span>• TKP ({SKD_SUBTEST_RULES.TKP.targetQuestions} soal): 1–5 / 0 (maks 225)</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Teks Soal *</label>
            <textarea
              rows={4}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Tuliskan pertanyaan atau studi kasus soal SKD..."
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Tipe Jawaban</label>
              {isTkp ? (
                <div className="w-full px-3.5 py-2.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-900 font-bold text-sm">
                  🎯 Single Choice — Skala Berbobot 1–5 (TKP)
                </div>
              ) : (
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
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Skala Poin SKD</label>
              <div className="w-full px-3.5 py-2.5 rounded-xl bg-gray-100 border border-gray-200 text-gray-800 font-extrabold text-sm flex items-center justify-between">
                <span>{isTkp ? '1 – 5 Poin per Opsi (Kosong = 0)' : 'Benar = 5 Poin • Salah/Kosong = 0'}</span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-xs font-black">
                  5 pts
                </span>
              </div>
            </div>
          </div>

          {/* Opsi Jawaban */}
          <div className="space-y-3 border-t pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-sm font-bold text-gray-700">
                {isTkp
                  ? 'Opsi Jawaban TKP A–E (Tentukan bobot 1–5 poin di sebelah kanan)'
                  : 'Opsi Jawaban (Centang kunci jawaban benar = 5 poin di kanan)'}
              </label>

              {isTkp ? (
                <button
                  type="button"
                  onClick={() =>
                    setOptions((prev) =>
                      prev.slice(0, 5).map((o, idx) => ({ ...o, points: DEFAULT_TKP_POINTS[idx] }))
                    )
                  }
                  className="text-xs font-bold text-fuchsia-700 hover:underline"
                >
                  🔄 Reset Skala 5→1
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setOptions([...options, { text: '', points: 5 }])}
                  className="text-xs font-bold text-indigo-600 hover:underline"
                >
                  + Tambah Opsi
                </button>
              )}
            </div>

            {isTkp && (
              <div
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between ${
                  tkpScaleStatus.valid
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                {tkpScaleStatus.valid ? (
                  <span>✅ Skala TKP valid: setiap nilai 1, 2, 3, 4, dan 5 dipakai tepat satu kali.</span>
                ) : (
                  <span>
                    ⚠️ Skala belum lengkap — pastikan nilai 1, 2, 3, 4, 5 tidak duplikat
                    {tkpScaleStatus.missing.length > 0 && ` (belum ada: ${tkpScaleStatus.missing.join(', ')})`}.
                  </span>
                )}
              </div>
            )}

            {options.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="font-black w-6 text-gray-500">{String.fromCharCode(65 + idx)}.</span>
                <input
                  type="text"
                  value={opt.text}
                  placeholder={`Teks opsi ${String.fromCharCode(65 + idx)}...`}
                  onChange={(e) => {
                    const oldVal = options[idx].text;
                    const nextVal = e.target.value;
                    setOptions(options.map((o, i) => (i === idx ? { ...o, text: nextVal } : o)));
                    if (correctAnswers.includes(oldVal)) {
                      setCorrectAnswers(correctAnswers.map((a) => (a === oldVal ? nextVal : a)));
                    }
                  }}
                  className="flex-1 rounded-xl border-gray-300 text-sm"
                  required={isTkp}
                />

                {isTkp ? (
                  <select
                    value={opt.points}
                    onChange={(e) => {
                      const nextPts = Number(e.target.value);
                      setOptions(options.map((o, i) => (i === idx ? { ...o, points: nextPts } : o)));
                    }}
                    className={`w-28 rounded-xl text-xs font-black border-2 ${
                      opt.points === 5
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : opt.points >= 3
                          ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                          : 'border-gray-300 bg-gray-50 text-gray-700'
                    }`}
                  >
                    {[5, 4, 3, 2, 1].map((p) => (
                      <option key={p} value={p}>
                        {p} Poin {p === 5 ? '★' : ''}
                      </option>
                    ))}
                  </select>
                ) : (
                  <>
                    <input
                      type={questionType === 'single' ? 'radio' : 'checkbox'}
                      name="correct_option"
                      checked={Boolean(opt.text.trim()) && correctAnswers.includes(opt.text)}
                      onChange={() => toggleCorrect(opt.text)}
                      className="h-5 w-5 text-emerald-600"
                      title="Tandai sebagai kunci jawaban benar (5 poin)"
                    />
                    {options.length > 2 && (
                      <button
                        type="button"
                        onClick={() => {
                          const removed = options[idx].text;
                          setOptions(options.filter((_, i) => i !== idx));
                          setCorrectAnswers(correctAnswers.filter((a) => a !== removed));
                        }}
                        className="px-2 py-1 text-xs font-bold text-rose-500 hover:bg-rose-50 rounded-lg"
                        title="Hapus opsi"
                      >
                        ✕
                      </button>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Pembahasan</label>
            <textarea
              rows={3}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Tuliskan penjelasan kunci jawaban / alasan urutan bobot poin TKP..."
              className="w-full rounded-xl border-gray-300 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Link to="/admin/questions" className="px-4 py-2.5 rounded-xl border text-sm font-bold text-gray-600">
              Batal
            </Link>
            <button
              type="submit"
              disabled={saving || (isTkp && !tkpScaleStatus.valid)}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow disabled:opacity-50"
            >
              {saving ? 'Menyimpan...' : '💾 Simpan Soal SKD'}
            </button>
          </div>
        </form>
      </div>
    </AuthenticatedLayout>
  );
}
