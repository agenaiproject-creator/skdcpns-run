import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';

interface MetaCat {
  id: number;
  name: string;
  questions_count: number;
}
interface MetaQ {
  id: number;
  category_id: number;
  category_name: string;
  question_text: string;
}

export default function AdminSimulationForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState<MetaCat[]>([]);
  const [questions, setQuestions] = useState<MetaQ[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(100);
  const [token, setToken] = useState('');
  const [passingScore, setPassingScore] = useState(311);
  const [isActive, setIsActive] = useState(true);
  const [randomize, setRandomize] = useState(true);
  const [selectionMode, setSelectionMode] = useState<'composition' | 'manual'>(isEdit ? 'manual' : 'composition');
  const [composition, setComposition] = useState<Record<number, number>>({});
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<{ categories: MetaCat[]; questions: MetaQ[] }>('/api/admin/simulations-meta').then((meta) => {
      setCategories(meta.categories);
      setQuestions(meta.questions);
      const comp: Record<number, number> = {};
      meta.categories.forEach((c) => (comp[c.id] = Math.min(10, c.questions_count)));
      setComposition(comp);
    });

    if (isEdit) {
      apiFetch<{
        simulation: {
          title: string;
          description: string | null;
          duration_minutes: number;
          token: string | null;
          passing_score: number;
          is_active: boolean;
          randomize_questions: boolean;
          selected_question_ids: number[];
        };
      }>(`/api/admin/simulations/${id}`).then((res) => {
        const s = res.simulation;
        setTitle(s.title);
        setDescription(s.description || '');
        setDurationMinutes(s.duration_minutes);
        setToken(s.token || '');
        setPassingScore(s.passing_score);
        setIsActive(s.is_active);
        setRandomize(s.randomize_questions);
        setSelectedIds(s.selected_question_ids || []);
      });
    }
  }, [id, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await apiFetch(isEdit ? `/api/admin/simulations/${id}` : '/api/admin/simulations', {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify({
          title,
          description,
          duration_minutes: durationMinutes,
          token,
          passing_score: passingScore,
          is_active: isActive,
          randomize_questions: randomize,
          selection_mode: isEdit ? 'manual' : selectionMode,
          composition,
          question_ids: selectedIds,
        }),
      });
      navigate('/admin/simulations');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal menyimpan simulasi.');
      setSaving(false);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-xl text-gray-900">
            {isEdit ? '✏️ Edit Paket Ujian Simulasi' : '➕ Buat Paket Ujian Simulasi Baru'}
          </h2>
          <Link to="/admin/simulations" className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-700">
            ⬅️ Kembali
          </Link>
        </div>
      }
    >
      <div className="py-10 max-w-4xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border p-6 space-y-5">
          {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-sm font-bold">⚠️ {error}</div>}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Judul Simulasi *</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border-gray-300" required />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Deskripsi</label>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl border-gray-300" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Durasi (Menit)</label>
              <input type="number" value={durationMinutes} onChange={(e) => setDurationMinutes(Number(e.target.value))} className="w-full rounded-xl border-gray-300" min={5} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Passing Grade</label>
              <input type="number" value={passingScore} onChange={(e) => setPassingScore(Number(e.target.value))} className="w-full rounded-xl border-gray-300" min={0} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Token (Opsional)</label>
              <input type="text" value={token} onChange={(e) => setToken(e.target.value.toUpperCase())} placeholder="SKD2026" className="w-full rounded-xl border-gray-300 font-mono uppercase" />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm font-bold">
              <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="rounded text-purple-600" />
              Aktifkan Simulasi
            </label>
            <label className="flex items-center gap-2 text-sm font-bold">
              <input type="checkbox" checked={randomize} onChange={(e) => setRandomize(e.target.checked)} className="rounded text-purple-600" />
              Acak Urutan Soal
            </label>
          </div>

          {!isEdit && (
            <div className="grid grid-cols-2 gap-3 pt-2 border-t">
              <button
                type="button"
                onClick={() => setSelectionMode('composition')}
                className={`p-3 rounded-xl border-2 font-bold text-sm ${
                  selectionMode === 'composition' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                }`}
              >
                🎲 Komposisi per Kategori
              </button>
              <button
                type="button"
                onClick={() => setSelectionMode('manual')}
                className={`p-3 rounded-xl border-2 font-bold text-sm ${
                  selectionMode === 'manual' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                }`}
              >
                ✅ Pilih Manual ({selectedIds.length})
              </button>
            </div>
          )}

          {selectionMode === 'composition' && !isEdit ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((c) => (
                <div key={c.id} className="p-3.5 rounded-xl border flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm">{c.name}</div>
                    <div className="text-xs text-gray-400">Tersedia: {c.questions_count}</div>
                  </div>
                  <input
                    type="number"
                    min={0}
                    max={c.questions_count}
                    value={composition[c.id] ?? 0}
                    onChange={(e) => setComposition({ ...composition, [c.id]: Number(e.target.value) })}
                    className="w-20 text-center font-bold rounded-xl border-gray-300"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto border rounded-xl divide-y">
              {questions.map((q) => (
                <label key={q.id} className="flex items-start gap-2.5 p-3 text-sm cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(q.id)}
                    onChange={() =>
                      setSelectedIds((prev) =>
                        prev.includes(q.id) ? prev.filter((x) => x !== q.id) : [...prev, q.id]
                      )
                    }
                    className="mt-1 rounded text-purple-600"
                  />
                  <div>
                    <span className="text-[11px] font-bold text-indigo-600">{q.category_name}</span>
                    <p className="text-gray-800">{q.question_text}</p>
                  </div>
                </label>
              ))}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-3 border-t">
            <Link to="/admin/simulations" className="px-4 py-2.5 rounded-xl border text-sm font-bold text-gray-600">Batal</Link>
            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-black text-sm">
              {saving ? 'Menyimpan...' : '💾 Simpan Paket Simulasi'}
            </button>
          </div>
        </form>
      </div>
    </AuthenticatedLayout>
  );
}
