import { useState, useEffect, useCallback } from 'react';
import type { ExamAnswerItem, QuestionOption } from '../../shared/types';
import { apiFetch, ApiError } from '../lib/api';
import ExamDeviceLock from './ExamDeviceLock';

interface ExamRunnerProps {
  title: string;
  sessionId: number;
  initialRemainingSeconds: number;
  initialAnswers: ExamAnswerItem[];
  answerEndpoint: string;
  finishEndpoint: string;
  onFinished: () => void;
  /** Kunci perangkat (ujian simulasi): endpoint cek berkala & ambil alih. */
  deviceEndpoint?: string;
  takeOverEndpoint?: string;
  /** Dipanggil setelah ujian dipindah kembali ke perangkat ini (muat ulang data). */
  onTakenOver?: () => void;
}

const DEVICE_CHECK_MS = 15_000;

export default function ExamRunner({
  title,
  initialRemainingSeconds,
  initialAnswers,
  answerEndpoint,
  finishEndpoint,
  onFinished,
  deviceEndpoint,
  takeOverEndpoint,
  onTakenOver,
}: ExamRunnerProps) {
  const [deviceLock, setDeviceLock] = useState<{ label: string | null } | null>(null);
  const markLockedIfMoved = (err: unknown) => {
    if (err instanceof ApiError && err.code === 'exam_other_device') {
      setDeviceLock({ label: (err.data.device_label as string | null) ?? null });
      return true;
    }
    return false;
  };

  // Cek berkala: bila ujian diambil alih perangkat lain, kunci layar ini.
  useEffect(() => {
    if (!deviceEndpoint || deviceLock) return;
    const t = setInterval(() => {
      apiFetch(deviceEndpoint).catch((err) => markLockedIfMoved(err));
    }, DEVICE_CHECK_MS);
    return () => clearInterval(t);
  }, [deviceEndpoint, deviceLock]);
  const [answers, setAnswers] = useState<ExamAnswerItem[]>(initialAnswers);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(initialRemainingSeconds);
  const [saveStatus, setSaveStatus] = useState('Tersimpan');
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [submittingFinish, setSubmittingFinish] = useState(false);
  const [fontSize, setFontSize] = useState<'text-sm' | 'text-base' | 'text-lg'>('text-base');

  const currentAnswer = answers[currentIndex];
  const currentQuestion = currentAnswer?.question;

  const answeredCount = answers.filter(
    (a) => a.selected_answers && a.selected_answers.length > 0 && !a.is_doubtful
  ).length;
  const doubtfulCount = answers.filter((a) => a.is_doubtful).length;
  const unansweredCount = answers.filter(
    (a) => !a.selected_answers || a.selected_answers.length === 0
  ).length;

  const handleFinish = useCallback(async () => {
    if (submittingFinish) return;
    setSubmittingFinish(true);
    try {
      await apiFetch(finishEndpoint, { method: 'POST' });
      onFinished();
    } catch (err) {
      markLockedIfMoved(err);
      setSubmittingFinish(false);
    }
  }, [finishEndpoint, onFinished, submittingFinish]);

  useEffect(() => {
    if (deviceLock) return;
    if (remainingSeconds <= 0) {
      handleFinish();
      return;
    }
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [remainingSeconds <= 0, handleFinish, deviceLock]);

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  const getOptionValue = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.key || opt.value || opt.text || '' : String(opt);
  const getOptionText = (opt: QuestionOption) =>
    typeof opt === 'object' && opt !== null ? opt.text || opt.value || '' : String(opt);

  const handleSelectOption = async (optValue: string) => {
    if (!currentAnswer || !currentQuestion) return;
    const isMultiple = currentQuestion.question_type === 'multiple';
    const currentSelected = currentAnswer.selected_answers || [];
    const nextSelected = isMultiple
      ? currentSelected.includes(optValue)
        ? currentSelected.filter((v) => v !== optValue)
        : [...currentSelected, optValue]
      : [optValue];

    setAnswers((prev) =>
      prev.map((a, i) => (i === currentIndex ? { ...a, selected_answers: nextSelected } : a))
    );

    setSaveStatus('Menyimpan...');
    try {
      await apiFetch(answerEndpoint, {
        method: 'POST',
        body: JSON.stringify({
          answer_id: currentAnswer.id,
          selected_answers: nextSelected,
        }),
      });
      setSaveStatus('Tersimpan');
    } catch (err) {
      setSaveStatus(markLockedIfMoved(err) ? 'Terkunci' : 'Gagal simpan!');
    }
  };

  const handleToggleDoubtful = async () => {
    if (!currentAnswer) return;
    const nextDoubtful = !currentAnswer.is_doubtful;
    setAnswers((prev) =>
      prev.map((a, i) => (i === currentIndex ? { ...a, is_doubtful: nextDoubtful } : a))
    );
    setSaveStatus('Menyimpan...');
    try {
      await apiFetch(answerEndpoint, {
        method: 'POST',
        body: JSON.stringify({
          answer_id: currentAnswer.id,
          is_doubtful: nextDoubtful,
        }),
      });
      setSaveStatus('Tersimpan');
    } catch (err) {
      setSaveStatus(markLockedIfMoved(err) ? 'Terkunci' : 'Gagal simpan!');
    }
  };

  if (!currentAnswer || !currentQuestion) return null;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {deviceLock && takeOverEndpoint && (
        <ExamDeviceLock
          movedAway
          deviceLabel={deviceLock.label}
          takeOverEndpoint={takeOverEndpoint}
          onTakenOver={() => (onTakenOver ? onTakenOver() : window.location.reload())}
        />
      )}
      {/* Top CBT Exam Bar */}
      <header className="bg-indigo-900 text-white px-4 sm:px-6 py-3.5 shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-extrabold text-base sm:text-lg leading-tight">{title}</h1>
            <p className="text-xs text-indigo-200">
              Soal {currentIndex + 1} dari {answers.length} • Status: {saveStatus}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-indigo-800 rounded-lg p-1 text-xs font-bold">
              {(['text-sm', 'text-base', 'text-lg'] as const).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`px-2 py-1 rounded ${fontSize === sz ? 'bg-white text-indigo-900' : 'text-indigo-200'}`}
                >
                  {['A-', 'A', 'A+'][i]}
                </button>
              ))}
            </div>

            <div
              className={`px-4 py-1.5 rounded-xl font-mono font-black text-base sm:text-lg shadow ${
                remainingSeconds <= 300 ? 'bg-rose-600 animate-pulse' : 'bg-amber-400 text-slate-950'
              }`}
            >
              ⏱️ {formatTime(remainingSeconds)}
            </div>

            <button
              type="button"
              onClick={() => setShowFinishModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-xs sm:text-sm shadow transition"
            >
              ✅ Selesai
            </button>
          </div>
        </div>
      </header>

      {/* Main Content + Grid Sidebar */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Panel Soal */}
        <section className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-indigo-100 text-indigo-800 font-black text-sm">
                  Soal #{currentIndex + 1}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600 font-bold text-xs">
                  {currentQuestion.question_type === 'multiple'
                    ? '☑️ Pilihan Ganda Kompleks (Pilih lebih dari 1)'
                    : '🎯 Pilihan Tunggal'}
                </span>
              </div>
              <span className="text-xs font-bold text-gray-400">Bobot: {currentQuestion.points} pts</span>
            </div>

            {currentQuestion.image_url && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-center">
                <img
                  src={currentQuestion.image_url}
                  alt={`Ilustrasi Soal ${currentIndex + 1}`}
                  className="max-h-80 object-contain"
                />
              </div>
            )}

            <div className={`${fontSize} text-gray-900 font-medium leading-relaxed whitespace-pre-line`}>
              {currentQuestion.question_text}
            </div>

            <div className="space-y-3 pt-2">
              {currentQuestion.options.map((opt, idx) => {
                const val = getOptionValue(opt);
                const text = getOptionText(opt);
                const selected = (currentAnswer.selected_answers || []).includes(val);
                const letter = String.fromCharCode(65 + idx);

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(val)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition flex items-start gap-3.5 ${
                      selected
                        ? 'border-indigo-600 bg-indigo-50/80 shadow-sm'
                        : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm shrink-0 ${
                        selected ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className={`${fontSize} text-gray-800 pt-0.5 leading-snug`}>{text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigasi Bawah */}
          <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm disabled:opacity-40"
            >
              ⬅️ Sebelumnya
            </button>

            <button
              type="button"
              onClick={handleToggleDoubtful}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm border transition ${
                currentAnswer.is_doubtful
                  ? 'bg-amber-400 border-amber-500 text-slate-950'
                  : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
              }`}
            >
              🚩 {currentAnswer.is_doubtful ? 'Ditandai Ragu-Ragu' : 'Tandai Ragu-Ragu'}
            </button>

            {currentIndex < answers.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(answers.length - 1, i + 1))}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow"
              >
                Selanjutnya ➡️
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowFinishModal(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow"
              >
                ✅ Kumpulkan Ujian
              </button>
            )}
          </div>
        </section>

        {/* Sidebar Navigasi Nomor Soal */}
        <aside className="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-gray-200 p-5 h-fit space-y-4">
          <h3 className="font-extrabold text-gray-900 text-sm uppercase tracking-wider">Navigasi Nomor Soal</h3>

          <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <div className="text-base font-black">{answeredCount}</div>
              Dijawab
            </div>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <div className="text-base font-black">{doubtfulCount}</div>
              Ragu-Ragu
            </div>
            <div className="p-2 rounded-xl bg-gray-100 text-gray-600">
              <div className="text-base font-black">{unansweredCount}</div>
              Kosong
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2 max-h-[420px] overflow-y-auto p-1.5 pr-2">
            {answers.map((a, idx) => {
              const hasAns = a.selected_answers && a.selected_answers.length > 0;
              const isCurrent = idx === currentIndex;
              let color = 'bg-gray-100 text-gray-700 border-gray-200';
              if (a.is_doubtful) color = 'bg-amber-400 text-slate-950 border-amber-500';
              else if (hasAns) color = 'bg-emerald-500 text-white border-emerald-600';

              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`py-2 rounded-lg font-extrabold text-xs border transition ${color} ${
                    isCurrent ? 'ring-2 ring-indigo-600 ring-offset-1 scale-105' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </main>

      {/* Modal Konfirmasi Selesai */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-black text-gray-900">Akhiri & Kumpulkan Jawaban?</h3>
            <p className="text-sm text-gray-600">
              Ringkasan pengerjaan Anda: <strong>{answeredCount} dijawab</strong>,{' '}
              <strong>{doubtfulCount} ragu-ragu</strong>, dan{' '}
              <strong className="text-rose-600">{unansweredCount} belum dijawab</strong>.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 text-sm font-bold"
              >
                Lanjutkan Ujian
              </button>
              <button
                type="button"
                disabled={submittingFinish}
                onClick={handleFinish}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black"
              >
                {submittingFinish ? 'Menghitung Skor...' : 'Ya, Kumpulkan Sekarang'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
