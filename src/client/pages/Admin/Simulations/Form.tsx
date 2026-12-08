import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AuthenticatedLayout from '../../../layouts/AuthenticatedLayout';
import { apiFetch, ApiError } from '../../../lib/api';
import { isoToWibDate, MAX_DURATION_DAYS, type DurationMode } from '../../../../shared/access';
import { isoToWibInput, wibInputToIso } from '../../../../shared/datetime';
import { paidLabelWarnings } from '../../../../shared/event';
import {
  PACKAGE_PRESETS,
  PACKAGE_PRESET_ORDER,
  isStandardPreset,
  resolvePresetBlueprint,
  totalBlueprintQuestions,
  type PackagePresetKey,
  type QuestionDrawMode,
} from '../../../../shared/packagePresets';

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

const BADGE_PRESETS = ['POPULER', 'GRATIS', 'TERBARU', 'TRYOUT AKBAR', 'SKD FULL', 'HOTS'];

/** Jadwal selalu diisi & ditampilkan dalam WIB, tidak bergantung zona waktu laptop admin. */
const toDatetimeLocal = isoToWibInput;

export default function AdminSimulationForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState<MetaCat[]>([]);
  const [questions, setQuestions] = useState<MetaQ[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('TERBARU');
  const [priceLabel, setPriceLabel] = useState('Gratis');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [durationMinutes, setDurationMinutes] = useState(PACKAGE_PRESETS.skd_full.defaultDurationMinutes);
  const [passingScore, setPassingScore] = useState(PACKAGE_PRESETS.skd_full.defaultPassingScore);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [showOnLanding, setShowOnLanding] = useState(true);
  const [randomize, setRandomize] = useState(true);

  // Preset 1-klik + mode penarikan soal per peserta vs seragam
  const [selectionMode, setSelectionMode] = useState<'preset' | 'composition' | 'manual'>('preset');
  const [packagePreset, setPackagePreset] = useState<PackagePresetKey>('skd_full');
  const [drawMode, setDrawMode] = useState<QuestionDrawMode>('per_participant');
  const [regenerateFixed, setRegenerateFixed] = useState(false);

  const [composition, setComposition] = useState<Record<number, number>>({});
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [manualSearch, setManualSearch] = useState('');
  const [manualCatFilter, setManualCatFilter] = useState<string>('all');
  const [accessType, setAccessType] = useState<'free' | 'paid'>('free');
  const [durationMode, setDurationMode] = useState<DurationMode>('forever');
  const [durationDays, setDurationDays] = useState(30);
  const [untilDate, setUntilDate] = useState('');
  const [purchaseUrl, setPurchaseUrl] = useState('');
  const [maxAttempts, setMaxAttempts] = useState('');
  const [reviewAfterEnd, setReviewAfterEnd] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<{ categories: MetaCat[]; questions: MetaQ[] }>('/api/admin/simulations-meta').then((meta) => {
      setCategories(meta.categories);
      setQuestions(meta.questions);
      setComposition((prev) => {
        if (Object.keys(prev).length > 0) return prev;
        const comp: Record<number, number> = {};
        meta.categories.forEach((c) => (comp[c.id] = Math.min(10, c.questions_count)));
        return comp;
      });
    });

    if (isEdit) {
      apiFetch<{
        simulation: {
          title: string;
          description: string | null;
          badge: string | null;
          price_label: string | null;
          show_on_landing: boolean;
          display_order: number;
          duration_minutes: number;
          passing_score: number;
          start_time_raw?: string | null;
          end_time_raw?: string | null;
          is_active: boolean;
          randomize_questions: boolean;
          package_preset?: string | null;
          draw_mode?: QuestionDrawMode;
          question_blueprint?: Record<number, number>;
          selected_question_ids: number[];
          access_type?: 'free' | 'paid';
          access_duration_mode?: DurationMode;
          access_duration_days?: number | null;
          access_until?: string | null;
          purchase_url?: string | null;
          max_attempts?: number | null;
          review_after_end?: number | boolean;
        };
      }>(`/api/admin/simulations/${id}`).then((res) => {
        const s = res.simulation;
        setTitle(s.title);
        setDescription(s.description || '');
        setBadge(s.badge || '');
        setPriceLabel(s.price_label || 'Gratis');
        setDisplayOrder(s.display_order ?? 0);
        setDurationMinutes(s.duration_minutes);
        setPassingScore(s.passing_score);
        setStartTime(toDatetimeLocal(s.start_time_raw));
        setEndTime(toDatetimeLocal(s.end_time_raw));
        setIsActive(s.is_active);
        setShowOnLanding(s.show_on_landing ?? true);
        setRandomize(s.randomize_questions);
        setSelectedIds(s.selected_question_ids || []);
        setAccessType(s.access_type === 'paid' ? 'paid' : 'free');
        setDurationMode(s.access_duration_mode || 'forever');
        setDurationDays(s.access_duration_days || 30);
        setUntilDate(isoToWibDate(s.access_until));
        setPurchaseUrl(s.purchase_url || '');
        setMaxAttempts(s.max_attempts ? String(s.max_attempts) : '');
        setReviewAfterEnd(Boolean(s.review_after_end));

        const savedDrawMode: QuestionDrawMode = s.draw_mode === 'per_participant' ? 'per_participant' : 'fixed';
        setDrawMode(savedDrawMode);

        if (isStandardPreset(s.package_preset)) {
          setSelectionMode('preset');
          setPackagePreset(s.package_preset);
        } else if (s.package_preset === 'custom' && s.question_blueprint && Object.keys(s.question_blueprint).length > 0 && savedDrawMode === 'per_participant') {
          setSelectionMode('composition');
          setComposition(s.question_blueprint);
        } else {
          setSelectionMode('manual');
        }
      });
    }
  }, [id, isEdit]);

  const applyPreset = (presetKey: PackagePresetKey) => {
    const meta = PACKAGE_PRESETS[presetKey];
    setSelectionMode('preset');
    setPackagePreset(presetKey);
    setDurationMinutes(meta.defaultDurationMinutes);
    setPassingScore(meta.defaultPassingScore);
  };

  const presetBlueprint = useMemo(
    () => resolvePresetBlueprint(packagePreset, categories),
    [packagePreset, categories]
  );

  const totalPresetQuestions = useMemo(() => totalBlueprintQuestions(presetBlueprint), [presetBlueprint]);

  const totalCompositionQuestions = useMemo(
    () => Object.values(composition).reduce((sum, n) => sum + (Number(n) || 0), 0),
    [composition]
  );

  const displayedTotalQuestions =
    selectionMode === 'preset'
      ? totalPresetQuestions || PACKAGE_PRESETS[packagePreset].targetQuestions
      : selectionMode === 'composition'
        ? totalCompositionQuestions
        : selectedIds.length;

  const filteredQuestions = useMemo(() => {
    const q = manualSearch.trim().toLowerCase();
    return questions.filter((item) => {
      if (manualCatFilter !== 'all' && String(item.category_id) !== manualCatFilter) return false;
      if (q && !item.question_text.toLowerCase().includes(q) && !item.category_name.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [questions, manualSearch, manualCatFilter]);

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
          badge: badge.trim() || null,
          price_label: priceLabel.trim() || 'Gratis',
          show_on_landing: showOnLanding,
          display_order: displayOrder,
          duration_minutes: durationMinutes,
          passing_score: passingScore,
          start_time: wibInputToIso(startTime),
          end_time: wibInputToIso(endTime),
          is_active: isActive,
          randomize_questions: randomize,
          selection_mode: selectionMode,
          package_preset: selectionMode === 'preset' ? packagePreset : 'custom',
          draw_mode: selectionMode === 'manual' ? 'fixed' : drawMode,
          regenerate_fixed: regenerateFixed,
          composition,
          question_ids: selectedIds,
          access_type: accessType,
          access_duration_mode: durationMode,
          access_duration_days: durationMode === 'days' ? durationDays : null,
          access_until: durationMode === 'until' ? untilDate : null,
          purchase_url: purchaseUrl.trim() || null,
          max_attempts: maxAttempts.trim() ? Number(maxAttempts) : null,
          review_after_end: reviewAfterEnd,
        }),
      });
      navigate('/admin/simulations');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal menyimpan paket try out.');
      setSaving(false);
    }
  };

  return (
    <AuthenticatedLayout
      header={
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-xl text-gray-900">
            {isEdit ? 'Edit Paket Try Out' : 'Buat Paket Try Out Baru'}
          </h2>
          <Link to="/admin/simulations" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold text-gray-700">
            Kembali
          </Link>
        </div>
      }
    >
      <div className="py-10 max-w-4xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border p-6 space-y-6 shadow-sm">
          {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-sm font-bold">⚠️ {error}</div>}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-200 bg-purple-50 p-4">
            <div className="text-sm text-purple-950">
              <strong>Membuat Try Out Akbar?</strong> Isi otomatis: Full SKD (110 soal · 100 menit), soal seragam untuk
              ranking setara, berbayar, 1x kesempatan, dan pembahasan ditahan sampai jadwal selesai.
            </div>
            <button
              type="button"
              onClick={() => {
                applyPreset('skd_full');
                setDrawMode('fixed');
                setAccessType('paid');
                setMaxAttempts('1');
                setReviewAfterEnd(true);
                setBadge('TRYOUT AKBAR');
                setRandomize(true);
                if (priceLabel === 'Gratis') setPriceLabel('');
              }}
              className="shrink-0 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-black"
            >
              Pakai preset Try Out Akbar
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-purple-700">Informasi Paket & Landing Page</h3>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Judul Paket Try Out *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Try Out Akbar SKD CPNS 2026 — Paket 3"
                className="w-full rounded-xl border-gray-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Deskripsi Paket</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Jelaskan kisi-kisi, keunggulan paket, dan target peserta yang tampil di Landing Page..."
                className="w-full rounded-xl border-gray-300"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Badge Label (Opsional)</label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="POPULER / GRATIS"
                  maxLength={30}
                  className="w-full rounded-xl border-gray-300 uppercase font-bold text-sm"
                />
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {BADGE_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBadge(preset)}
                      className="px-2 py-0.5 rounded-md bg-purple-50 hover:bg-purple-100 text-purple-700 text-[10px] font-bold"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Label Harga / Akses</label>
                <input
                  type="text"
                  value={priceLabel}
                  onChange={(e) => setPriceLabel(e.target.value)}
                  placeholder="Gratis / Rp 25.000"
                  maxLength={40}
                  className="w-full rounded-xl border-gray-300 font-semibold text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Urutan di Landing</label>
                <input
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="w-full rounded-xl border-gray-300"
                />
                <p className="text-[11px] text-gray-400 mt-1">Angka lebih kecil tampil lebih dulu.</p>
              </div>
            </div>
          </div>

          {/* JENIS PAKET & DISTRIBUSI SOAL (1-KLIK TANPA RIBET) */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-purple-700">
                  Jenis Paket &amp; Komposisi Soal
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Pilih jenis paket 1-klik — jumlah soal, durasi default, dan passing grade otomatis menyesuaikan standar SKD.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold">
                Total: {displayedTotalQuestions} Soal
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PACKAGE_PRESET_ORDER.map((key) => {
                const meta = PACKAGE_PRESETS[key];
                const active = selectionMode === 'preset' && packagePreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => applyPreset(key)}
                    className={`text-left p-4 rounded-xl border-2 transition-all ${
                      active
                        ? 'border-purple-600 bg-purple-50 shadow-sm'
                        : 'border-gray-200 hover:border-purple-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-sm text-gray-900">{meta.label}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                          active ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {meta.targetQuestions} Soal · {meta.defaultDurationMinutes} mnt
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{meta.compositionSummary}</p>
                    <p className="text-[11px] text-gray-400 mt-1">Default Passing Grade: {meta.defaultPassingScore}</p>
                  </button>
                );
              })}
            </div>

            {selectionMode === 'preset' && categories.length > 0 && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-700">
                <div className="font-bold text-slate-800 mb-1.5">Rincian otomatis dari Bank Soal:</div>
                <div className="flex flex-wrap gap-2">
                  {categories
                    .filter((c) => (presetBlueprint[c.id] ?? 0) > 0)
                    .map((c) => (
                      <span
                        key={c.id}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-semibold"
                      >
                        <span>{c.name}:</span>
                        <strong className="text-purple-700">{presetBlueprint[c.id]}</strong>
                        <span className="text-slate-400">/ {c.questions_count}</span>
                      </span>
                    ))}
                </div>
              </div>
            )}

            {/* MODE DISTRIBUSI SOAL ANTAR PESERTA */}
            {selectionMode !== 'manual' && (
              <fieldset className="space-y-2 pt-1">
                <legend className="text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-2">
                  Distribusi Soal Antar Peserta
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3.5 ${
                      drawMode === 'per_participant' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="draw_mode"
                      value="per_participant"
                      checked={drawMode === 'per_participant'}
                      onChange={() => setDrawMode('per_participant')}
                      className="mt-1 text-indigo-600"
                    />
                    <span>
                      <span className="block text-sm font-black text-gray-900">
                        Berbeda tiap peserta <span className="text-[11px] font-bold text-indigo-700">(Rekomendasi)</span>
                      </span>
                      <span className="block text-xs text-gray-600 mt-0.5">
                        Setiap peserta &amp; percobaan ulang otomatis menarik kombinasi soal berbeda dari bank soal, dengan prioritas soal yang belum pernah dikerjakan.
                      </span>
                    </span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3.5 ${
                      drawMode === 'fixed' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="draw_mode"
                      value="fixed"
                      checked={drawMode === 'fixed'}
                      onChange={() => setDrawMode('fixed')}
                      className="mt-1 text-purple-600"
                    />
                    <span>
                      <span className="block text-sm font-black text-gray-900">Soal seragam (Try Out Akbar)</span>
                      <span className="block text-xs text-gray-600 mt-0.5">
                        Sistem otomatis memilihkan 1 set soal tetap saat paket disimpan agar ranking 100% setara. Urutan soal &amp; opsi tetap bisa diacak.
                      </span>
                    </span>
                  </label>
                </div>

                {isEdit && selectionMode === 'preset' && drawMode === 'fixed' && selectedIds.length > 0 && (
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-700 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={regenerateFixed}
                      onChange={(e) => setRegenerateFixed(e.target.checked)}
                      className="rounded text-purple-600"
                    />
                    Acak ulang set soal tetap dari bank soal saat menyimpan (biarkan tidak dicentang untuk mempertahankan {selectedIds.length} soal saat ini)
                  </label>
                )}
              </fieldset>
            )}

            {/* MODE LANJUTAN (OPSIONAL / TERSEMBUNYI SECARA DEFAULT) */}
            <div className="pt-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-gray-400 font-semibold">Butuh pengaturan khusus?</span>
                <button
                  type="button"
                  onClick={() => setSelectionMode(selectionMode === 'composition' ? 'preset' : 'composition')}
                  className={`px-2.5 py-1 rounded-lg font-bold border ${
                    selectionMode === 'composition'
                      ? 'border-purple-600 bg-purple-50 text-purple-800'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {selectionMode === 'composition' ? 'Tutup Komposisi Custom' : 'Atur Jumlah per Kategori'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectionMode(selectionMode === 'manual' ? 'preset' : 'manual')}
                  className={`px-2.5 py-1 rounded-lg font-bold border ${
                    selectionMode === 'manual'
                      ? 'border-purple-600 bg-purple-50 text-purple-800'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {selectionMode === 'manual' ? 'Tutup Pilih Manual' : `Pilih Soal Manual (${selectedIds.length})`}
                </button>
              </div>

              {selectionMode === 'composition' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  {categories.map((c) => (
                    <div key={c.id} className="p-3.5 rounded-xl border flex items-center justify-between">
                      <div>
                        <div className="font-bold text-sm">{c.name}</div>
                        <div className="text-xs text-gray-400">Tersedia: {c.questions_count} soal</div>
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
              )}

              {selectionMode === 'manual' && (
                <div className="space-y-3 mt-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={manualSearch}
                      onChange={(e) => setManualSearch(e.target.value)}
                      placeholder="Cari teks soal..."
                      className="rounded-xl border-gray-300 text-sm"
                    />
                    <select
                      value={manualCatFilter}
                      onChange={(e) => setManualCatFilter(e.target.value)}
                      className="rounded-xl border-gray-300 text-sm"
                    >
                      <option value="all">Semua Kategori ({questions.length})</option>
                      {categories.map((c) => (
                        <option key={c.id} value={String(c.id)}>
                          {c.name} ({c.questions_count})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="max-h-72 overflow-y-auto border rounded-xl divide-y">
                    {filteredQuestions.map((q) => (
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
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-purple-700">Akses Paket</h3>
              <p className="text-xs text-gray-500 mt-1">
                Paket berbayar hanya bisa dikerjakan peserta yang punya akses: lewat kode aktivasi atau diberikan admin di
                halaman <strong>Akses &amp; Kode</strong>.
              </p>
            </div>

            <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <legend className="sr-only">Jenis akses</legend>
              {(
                [
                  ['free', 'Gratis', 'Semua peserta yang login bisa mengerjakan.'],
                  ['paid', 'Berbayar', 'Perlu kode aktivasi atau akses dari admin.'],
                ] as const
              ).map(([value, label, hint]) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 ${
                    accessType === value ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="access_type"
                    value={value}
                    checked={accessType === value}
                    onChange={() => {
                      setAccessType(value);
                      if (value === 'paid' && /\bgratis\b/i.test(priceLabel)) setPriceLabel('');
                    }}
                    className="mt-1 text-purple-600"
                  />
                  <span>
                    <span className="block text-sm font-black text-gray-900">{label}</span>
                    <span className="block text-xs text-gray-500">{hint}</span>
                  </span>
                </label>
              ))}
            </fieldset>

            {paidLabelWarnings(accessType, badge, priceLabel).map((w) => (
              <p key={w} role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                ⚠️ {w}
              </p>
            ))}

            {accessType === 'paid' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700" htmlFor="duration_mode">
                    Masa aktif default
                  </label>
                  <select
                    id="duration_mode"
                    value={durationMode}
                    onChange={(e) => setDurationMode(e.target.value as DurationMode)}
                    className="w-full rounded-xl border-gray-300 text-sm"
                  >
                    <option value="forever">Tanpa batas masa aktif (ikuti jadwal/kuota paket)</option>
                    <option value="days">Sekian hari sejak diaktifkan</option>
                    <option value="until">Sampai tanggal tertentu</option>
                  </select>
                  {durationMode === 'days' && (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={MAX_DURATION_DAYS}
                        value={durationDays}
                        onChange={(e) => setDurationDays(Number(e.target.value))}
                        className="w-28 rounded-xl border-gray-300 text-sm"
                        aria-label="Jumlah hari"
                        required
                      />
                      <span className="text-sm text-gray-600">hari</span>
                    </div>
                  )}
                  {durationMode === 'until' && (
                    <input
                      type="date"
                      value={untilDate}
                      onChange={(e) => setUntilDate(e.target.value)}
                      className="w-full rounded-xl border-gray-300 text-sm"
                      aria-label="Berlaku sampai tanggal"
                      required
                    />
                  )}
                  <p className="text-[11px] text-gray-500">
                    Dipakai saat kode dibuat atau akses diberikan; bisa diganti per kumpulan kode. Masa aktif yang masih
                    berjalan akan diperpanjang, tidak di-reset.
                  </p>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700" htmlFor="purchase_url">
                    Link &quot;Cara membeli&quot; (opsional)
                  </label>
                  <input
                    id="purchase_url"
                    type="url"
                    value={purchaseUrl}
                    onChange={(e) => setPurchaseUrl(e.target.value)}
                    placeholder="https://wa.me/62812xxxx"
                    className="w-full rounded-xl border-gray-300 text-sm"
                  />
                  <p className="text-[11px] text-gray-500">
                    Ditampilkan ke peserta yang belum punya akses, mis. link WhatsApp admin atau toko online.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-sm font-black uppercase tracking-wider text-purple-700">Pengaturan Ujian & Jadwal</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Durasi (Menit)</label>
                <input
                  type="number"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full rounded-xl border-gray-300"
                  min={5}
                />
                <p className="text-[11px] text-gray-400 mt-1">
                  Otomatis terisi sesuai jenis paket (Full SKD 100m, TWK 30m, TIU 35m, TKP 40m), tetap bisa diubah.
                </p>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Passing Grade</label>
                <input
                  type="number"
                  value={passingScore}
                  onChange={(e) => setPassingScore(Number(e.target.value))}
                  className="w-full rounded-xl border-gray-300"
                  min={0}
                />
                <p className="text-[11px] text-gray-400 mt-1">
                  Standar SKD: Full 311 · TWK 65 · TIU 80 · TKP 166.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Jadwal Mulai (WIB, opsional)</label>
                <input
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-xl border-gray-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Jadwal Selesai (WIB, opsional)</label>
                <input
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-xl border-gray-300 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-1">
              <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded text-purple-600"
                />
                Aktifkan Paket Try Out
              </label>
              <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={showOnLanding}
                  onChange={(e) => setShowOnLanding(e.target.checked)}
                  className="rounded text-indigo-600"
                />
                Tampilkan di Landing Page
              </label>
              <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={randomize}
                  onChange={(e) => setRandomize(e.target.checked)}
                  className="rounded text-purple-600"
                />
                <span>
                  Acak Urutan Soal &amp; Pilihan Jawaban
                  <span className="block text-[11px] font-normal text-gray-400">
                    Tiap peserta mendapat urutan berbeda. Soal figural (opsi A–E pada gambar) tidak diacak opsinya.
                  </span>
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
              <div>
                <label htmlFor="max_attempts" className="block text-sm font-bold text-gray-700 mb-1">
                  Batas kesempatan per peserta
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="max_attempts"
                    type="number"
                    min={1}
                    max={100}
                    value={maxAttempts}
                    onChange={(e) => setMaxAttempts(e.target.value)}
                    placeholder="Tanpa batas"
                    className="w-32 rounded-xl border-gray-300 text-sm"
                  />
                  <span className="text-sm text-gray-600">kali</span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">Kosongkan untuk tanpa batas. Berlaku bila voucher tidak menentukan jumlah kesempatan sendiri (atur di Akses &amp; Kode → Varian &amp; Harga).</p>
              </div>
              <div>
                <label className="flex items-start gap-2 text-sm font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={reviewAfterEnd}
                    onChange={(e) => setReviewAfterEnd(e.target.checked)}
                    className="mt-0.5 rounded text-purple-600"
                  />
                  <span>
                    Tahan pembahasan sampai jadwal selesai
                    <span className="block text-[11px] font-normal text-gray-500">
                      Peserta tetap melihat skor &amp; analisis, tapi kunci jawaban baru terbuka setelah &quot;Jadwal
                      Selesai&quot;. Mencegah soal bocor.
                    </span>
                  </span>
                </label>
                {reviewAfterEnd && !endTime && (
                  <p className="mt-1 text-[11px] font-bold text-rose-600">Isi &quot;Jadwal Selesai&quot; di atas.</p>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t">
            <Link to="/admin/simulations" className="px-4 py-2.5 rounded-xl border text-sm font-bold text-gray-600">
              Batal
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm shadow"
            >
              {saving ? 'Menyimpan...' : 'Simpan Paket Try Out'}
            </button>
          </div>
        </form>
      </div>
    </AuthenticatedLayout>
  );
}
