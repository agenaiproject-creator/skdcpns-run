import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../layouts/AuthenticatedLayout';
import { hasWeightedOptionPoints } from '../../shared/skd';
import type { ExamAnswerItem, QuestionFull, QuestionOption } from '../../shared/types';

interface ExamReviewProps {
  title: string;
  backLink: string;
  backLabel: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationTaken: string;
  finishedAt: string;
  passingScore?: number;
  isPassed?: boolean;
  answers: ExamAnswerItem[];
  /** Konten tambahan di bawah kartu ringkasan (mis. analisis hasil). */
  analysis?: ReactNode;
  /** Bila diisi, menggantikan daftar soal & pembahasan (mis. pembahasan ditahan sampai event selesai). */
  answersLocked?: ReactNode;
}

export default function ExamReview({
  title,
  backLink,
  backLabel,
  score,
  correctCount,
  totalQuestions,
  durationTaken,
  finishedAt,
  passingScore,
  isPassed,
  answers,
  analysis,
  answersLocked,
}: ExamReviewProps) {
  const [filter, setFilter] = useState<'all' | 'correct' | 'wrong'>('all');
  const [page, setPage] = useState(0);
  const [jumpTo, setJumpTo] = useState<number | null>(null);
  const [showJump, setShowJump] = useState(false);

  const filtered = answers.filter((a) => {
    if (filter === 'correct') return Boolean(a.is_correct);
    if (filter === 'wrong') return !a.is_correct;
    return true;
  });
  const PAGE_SIZE = 10;
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const visible = filtered.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const changeFilter = (f: 'all' | 'correct' | 'wrong') => {
    setFilter(f);
    setPage(0);
  };
  const changePage = (p: number) => {
    setPage(p);
    document.getElementById('daftar-pembahasan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const jump = (answerId: number) => {
    const idx = answers.findIndex((a) => a.id === answerId);
    setFilter('all');
    setPage(Math.floor(idx / PAGE_SIZE));
    setJumpTo(answerId);
    setShowJump(false);
  };
  useEffect(() => {
    if (jumpTo === null) return;
    document.getElementById(`soal-${jumpTo}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setJumpTo(null);
  }, [jumpTo, page, filter]);

  const resultTone = (a: ExamAnswerItem) => {
    const q = a.question as QuestionFull;
    if (a.is_correct) return 'bg-emerald-500 text-white border-emerald-600';
    if (hasWeightedOptionPoints(q.options) && (a.points_earned ?? 0) > 0) return 'bg-amber-400 text-slate-950 border-amber-500';
    return 'bg-rose-500 text-white border-rose-600';
  };

  const pager = pageCount > 1 && (
    <div className="flex items-center justify-between gap-2">
      <button
        type="button"
        disabled={safePage === 0}
        onClick={() => changePage(safePage - 1)}
        className="px-4 py-2.5 rounded-xl bg-white border text-sm font-bold text-gray-700 disabled:opacity-40"
      >
        ‹ Sebelumnya
      </button>
      <span className="text-xs font-bold text-gray-500">
        Soal {filtered.length ? safePage * PAGE_SIZE + 1 : 0}–{Math.min(filtered.length, (safePage + 1) * PAGE_SIZE)} dari {filtered.length}
      </span>
      <button
        type="button"
        disabled={safePage >= pageCount - 1}
        onClick={() => changePage(safePage + 1)}
        className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold disabled:opacity-40"
      >
        Berikutnya ›
      </button>
    </div>
  );

  const getOptionValue = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.key || opt.value || opt.text || '' : String(opt);
  const getOptionText = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.text || opt.value || '' : String(opt);

  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-extrabold text-lg sm:text-xl text-gray-900">📊 Hasil & Pembahasan: {title}</h2>
            <p className="text-xs text-gray-500">Selesai: {finishedAt} • Durasi: {durationTaken}</p>
          </div>
          <Link
            to={backLink}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shrink-0"
          >
            ← {backLabel}
          </Link>
        </div>
      }
    >
      <div className="py-5 sm:py-8 max-w-5xl mx-auto px-4 space-y-6">
        {/* Summary Card */}
        <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 rounded-3xl p-4 sm:p-8 text-white shadow-xl grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
          <div className="bg-white/10 rounded-2xl p-3 sm:p-4">
            <div className="text-xs text-indigo-200 uppercase font-bold">Total Skor</div>
            <div className="text-2xl sm:text-3xl font-black text-amber-300 font-mono mt-1">{score}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-3 sm:p-4">
            <div className="text-xs text-indigo-200 uppercase font-bold">Jawaban Benar</div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-300 mt-1">
              {correctCount}/{totalQuestions}
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl p-3 sm:p-4">
            <div className="text-xs text-indigo-200 uppercase font-bold">Akurasi</div>
            <div className="text-2xl sm:text-3xl font-black mt-1">{accuracy}%</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-3 sm:p-4 flex flex-col justify-center">
            {passingScore !== undefined ? (
              <>
                <div className="text-xs text-indigo-200 uppercase font-bold">Passing Grade ({passingScore})</div>
                <div className={`text-lg font-black mt-1 ${isPassed ? 'text-emerald-300' : 'text-rose-300'}`}>
                  {isPassed ? '✅ LULUS' : '❌ BELUM LULUS'}
                </div>
              </>
            ) : (
              <>
                <div className="text-xs text-indigo-200 uppercase font-bold">Durasi</div>
                <div className="text-lg font-black mt-1">{durationTaken}</div>
              </>
            )}
          </div>
        </div>

        {analysis}

        {answersLocked ?? (
        <>
        {/* Filter Buttons */}
        <div id="daftar-pembahasan" className="scroll-mt-20 flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          <button
            type="button"
            onClick={() => changeFilter('all')}
            className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-extrabold ${
              filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border'
            }`}
          >
            Semua Soal ({answers.length})
          </button>
          <button
            type="button"
            onClick={() => changeFilter('correct')}
            className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-extrabold ${
              filter === 'correct' ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700 border'
            }`}
          >
            ✅ Benar ({correctCount})
          </button>
          <button
            type="button"
            onClick={() => changeFilter('wrong')}
            className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-extrabold ${
              filter === 'wrong' ? 'bg-rose-600 text-white' : 'bg-white text-rose-700 border'
            }`}
          >
            ❌ Salah / Kosong ({answers.length - correctCount})
          </button>
        </div>

        {/* Lompat ke nomor soal */}
        <div className="bg-white rounded-2xl border shadow-sm">
          <button
            type="button"
            onClick={() => setShowJump((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3 text-sm font-extrabold text-gray-800"
          >
            <span>🔢 Lompat ke nomor soal</span>
            <span className="text-xs text-gray-500">{showJump ? 'Tutup ▲' : 'Buka ▼'}</span>
          </button>
          {showJump && (
            <div className="px-4 pb-4 space-y-3">
              <div className="flex flex-wrap gap-3 text-[11px] font-bold text-gray-500">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-500" /> Benar</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-400" /> Skor TKP sebagian</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-rose-500" /> Salah / kosong</span>
              </div>
              <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
                {answers.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => jump(a.id)}
                    className={`h-10 rounded-lg border text-xs font-extrabold ${resultTone(a)}`}
                  >
                    {a.question_order}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {pager}

        {/* Review Items */}
        <div className="space-y-4">
          {visible.map((ans) => {
            const q = ans.question as QuestionFull;
            const correctList = (q.correct_answers || []).map(String);
            const selectedList = (ans.selected_answers || []).map(String);
            const isWeightedTkp = hasWeightedOptionPoints(q.options);
            const earned = ans.points_earned ?? 0;

            return (
              <div
                key={ans.id}
                id={`soal-${ans.id}`}
                className={`scroll-mt-20 bg-white rounded-2xl shadow-sm border-2 p-4 sm:p-6 space-y-4 ${
                  ans.is_correct
                    ? 'border-emerald-200'
                    : isWeightedTkp && earned > 0
                      ? 'border-amber-200'
                      : 'border-rose-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-black text-sm text-gray-800">Soal #{ans.question_order}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                      ans.is_correct
                        ? 'bg-emerald-100 text-emerald-800'
                        : isWeightedTkp && earned > 0
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {isWeightedTkp
                      ? earned > 0
                        ? `⭐ Skor TKP (+${earned} / 5 pts)`
                        : '❌ Kosong (0 pts)'
                      : ans.is_correct
                        ? `✅ Benar (+${earned} pts)`
                        : '❌ Salah / Kosong (0 pts)'}
                  </span>
                </div>

                {q.image_url && (
                  <div className="bg-slate-50 p-3 rounded-xl flex justify-center">
                    <img src={q.image_url} alt="" className="max-h-64 max-w-full object-contain" />
                  </div>
                )}

                <p className="text-gray-900 font-semibold whitespace-pre-line break-words">{q.question_text}</p>

                <div className="space-y-2">
                  {q.options.map((opt, idx) => {
                    const val = getOptionValue(opt);
                    const text = getOptionText(opt);
                    const optPoints =
                      typeof opt === 'object' && opt !== null && typeof opt.points === 'number'
                        ? opt.points
                        : null;
                    const isCorr = isWeightedTkp ? optPoints === 5 : correctList.includes(val);
                    const isSel = selectedList.includes(val);

                    let cls = 'bg-gray-50 border-gray-200 text-gray-700';
                    if (isCorr) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                    else if (isSel && isWeightedTkp) cls = 'bg-amber-50 border-amber-400 text-amber-900 font-bold';
                    else if (isSel && !isCorr) cls = 'bg-rose-50 border-rose-500 text-rose-900 font-bold';

                    return (
                      <div key={idx} className={`p-3 rounded-xl border text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 ${cls}`}>
                        <span className="break-words min-w-0">
                          <strong>{String.fromCharCode(65 + idx)}.</strong> {text}
                        </span>
                        <span className="text-xs font-black shrink-0 flex items-center gap-1.5">
                          {optPoints !== null && (
                            <span className="px-2 py-0.5 rounded-md bg-white/80 border text-gray-700">
                              {optPoints} poin
                            </span>
                          )}
                          {isWeightedTkp ? (
                            <>
                              {isCorr && '★ Tertinggi'}
                              {isSel && ' • Pilihan Anda'}
                            </>
                          ) : (
                            <>
                              {isCorr && '✓ Kunci'} {isSel && !isCorr && '✗ Pilihan Anda'}
                            </>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {q.explanation && (
                  <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-sm text-indigo-950 whitespace-pre-line">
                    <div className="font-extrabold text-xs uppercase text-indigo-700 mb-1">💡 Pembahasan:</div>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {pager}
        </>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
