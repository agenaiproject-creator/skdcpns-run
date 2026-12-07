import { useState, type ReactNode } from 'react';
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

  const filtered = answers.filter((a) => {
    if (filter === 'correct') return Boolean(a.is_correct);
    if (filter === 'wrong') return !a.is_correct;
    return true;
  });

  const getOptionValue = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.key || opt.value || opt.text || '' : String(opt);
  const getOptionText = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.text || opt.value || '' : String(opt);

  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return (
    <AuthenticatedLayout
      header={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-xl text-gray-900">📊 Hasil & Pembahasan: {title}</h2>
            <p className="text-xs text-gray-500">Selesai: {finishedAt} • Durasi: {durationTaken}</p>
          </div>
          <Link
            to={backLink}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
          >
            ⬅️ {backLabel}
          </Link>
        </div>
      }
    >
      <div className="py-8 max-w-5xl mx-auto px-4 space-y-6">
        {/* Summary Card */}
        <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-white/10 rounded-2xl p-4">
            <div className="text-xs text-indigo-200 uppercase font-bold">Total Skor</div>
            <div className="text-3xl font-black text-amber-300 font-mono mt-1">{score}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4">
            <div className="text-xs text-indigo-200 uppercase font-bold">Jawaban Benar</div>
            <div className="text-3xl font-black text-emerald-300 mt-1">
              {correctCount}/{totalQuestions}
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4">
            <div className="text-xs text-indigo-200 uppercase font-bold">Akurasi</div>
            <div className="text-3xl font-black mt-1">{accuracy}%</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 flex flex-col justify-center">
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
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold ${
              filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border'
            }`}
          >
            Semua Soal ({answers.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('correct')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold ${
              filter === 'correct' ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700 border'
            }`}
          >
            ✅ Benar ({correctCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('wrong')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold ${
              filter === 'wrong' ? 'bg-rose-600 text-white' : 'bg-white text-rose-700 border'
            }`}
          >
            ❌ Salah / Kosong ({answers.length - correctCount})
          </button>
        </div>

        {/* Review Items */}
        <div className="space-y-4">
          {filtered.map((ans) => {
            const q = ans.question as QuestionFull;
            const correctList = (q.correct_answers || []).map(String);
            const selectedList = (ans.selected_answers || []).map(String);
            const isWeightedTkp = hasWeightedOptionPoints(q.options);
            const earned = ans.points_earned ?? 0;

            return (
              <div
                key={ans.id}
                className={`bg-white rounded-2xl shadow-sm border-2 p-6 space-y-4 ${
                  ans.is_correct
                    ? 'border-emerald-200'
                    : isWeightedTkp && earned > 0
                      ? 'border-amber-200'
                      : 'border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between">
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
                    <img src={q.image_url} alt="" className="max-h-64 object-contain" />
                  </div>
                )}

                <p className="text-gray-900 font-semibold whitespace-pre-line">{q.question_text}</p>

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
                      <div key={idx} className={`p-3 rounded-xl border text-sm flex items-center justify-between gap-2 ${cls}`}>
                        <span>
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
        </>
        )}
      </div>
    </AuthenticatedLayout>
  );
}
