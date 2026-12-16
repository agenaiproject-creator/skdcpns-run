import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch } from '../../../lib/api';
import { detectSkdSubtest, hasWeightedOptionPoints } from '../../../../shared/skd';
import type { CategoryItem, QuestionFull } from '../../../../shared/types';

export default function AdminQuestionsIndex() {
  const [questions, setQuestions] = useState<QuestionFull[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [filterCat, setFilterCat] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 20;

  const load = () => {
    apiFetch<{ questions: QuestionFull[]; categories: CategoryItem[] }>('/api/admin/questions').then((res) => {
      setQuestions(res.questions);
      setCategories(res.categories);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      const mc = filterCat === 'all' || String(q.category_id) === filterCat;
      const ms = !search.trim() || q.question_text.toLowerCase().includes(search.toLowerCase());
      return mc && ms;
    });
  }, [questions, filterCat, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus butir soal ini dari Bank Soal CBT?')) return;
    await apiFetch(`/api/admin/questions/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-2xl text-gray-900">Bank Soal CBT ({questions.length} Soal)</h2>
            <p className="text-sm text-gray-500">Kelola soal untuk paket Try Out (Modul Latihan kini khusus admin untuk mencoba soal).</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/admin/questions/import"
              className="px-5 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold text-sm rounded-xl"
            >
              Impor dari Excel
            </Link>
            <Link to="/admin/questions/create" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow">
              Tambah Soal Baru
            </Link>
          </div>
        </div>
      }
    >
      <div className="py-5 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="bg-white rounded-2xl border p-4 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Cari teks soal..."
            className="flex-1 rounded-xl border-gray-300 text-sm"
          />
          <select
            value={filterCat}
            onChange={(e) => {
              setFilterCat(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border-gray-300 text-sm font-semibold"
          >
            <option value="all">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="bg-white rounded-2xl border overflow-hidden">
          {/* Kartu untuk HP */}
          <ul className="md:hidden divide-y">
            {paged.map((q) => (
              <li key={q.id} className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-bold text-[11px] truncate">
                    {detectSkdSubtest(q.category_name)} · {q.category_name}
                  </span>
                  <span className="font-mono text-[11px] text-gray-400 shrink-0">#{q.id}</span>
                </div>
                <p className="line-clamp-3 text-sm text-gray-800 font-medium">{q.question_text}</p>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-bold text-gray-500">
                    <span className="px-2 py-0.5 rounded-md bg-gray-100">
                      {hasWeightedOptionPoints(q.options) ? 'Skala 1–5' : q.question_type === 'multiple' ? 'Multiple' : 'Single'}
                    </span>
                    {!hasWeightedOptionPoints(q.options) && <span className="px-2 py-0.5 rounded-md bg-gray-100">{q.points} poin</span>}
                    {q.image_url && <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">Gambar</span>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Link to={`/admin/questions/${q.id}/edit`} className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs">
                      Edit
                    </Link>
                    <button type="button" onClick={() => handleDelete(q.id)} className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-bold text-xs">
                      Hapus
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b text-xs uppercase text-gray-500">
                <tr>
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Pertanyaan</th>
                  <th className="py-3 px-4 text-center">Tipe</th>
                  <th className="py-3 px-4 text-center">Poin</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paged.map((q) => (
                  <tr key={q.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-mono text-xs text-gray-400">#{q.id}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs">
                        [{detectSkdSubtest(q.category_name)}] {q.category_name}
                      </span>
                    </td>
                    <td className="py-3 px-4 max-w-md">
                      <p className="line-clamp-2 text-gray-800 font-medium">{q.question_text}</p>
                      {q.image_url && <span className="text-[11px] text-emerald-600 font-bold">Ada Gambar</span>}
                    </td>
                    <td className="py-3 px-4 text-center text-xs font-bold">
                      {hasWeightedOptionPoints(q.options)
                        ? 'Skala 1–5'
                        : q.question_type === 'multiple'
                          ? 'Multiple'
                          : 'Single'}
                    </td>
                    <td className="py-3 px-4 text-center font-bold">
                      {hasWeightedOptionPoints(q.options) ? '1–5' : `${q.points}`}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                      <Link to={`/admin/questions/${q.id}/edit`} className="text-indigo-600 font-bold text-xs hover:underline">
                        Edit
                      </Link>
                      <button type="button" onClick={() => handleDelete(q.id)} className="text-rose-600 font-bold text-xs hover:underline">
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <span>Menampilkan {paged.length} dari {filtered.length} soal</span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1.5 rounded-lg border font-bold disabled:opacity-40"
              >
                ← Sebelumnya
              </button>
              <span className="px-2 py-1.5 font-bold">Hal {page}/{totalPages}</span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-lg border font-bold disabled:opacity-40"
              >
                Berikutnya →
              </button>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
