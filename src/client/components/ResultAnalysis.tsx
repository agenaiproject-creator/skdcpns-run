import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import type { RankingInfo, SessionAnalysis, SubtestAnalysis, TopicAnalysis } from '../../shared/analysis';
import type { ScoreHistoryPoint } from '../../shared/types';

/**
 * Warna grafik (light mode). Satu seri = satu hue (biru); status lulus/belum memakai
 * warna status yang selalu disertai ikon + teks, tidak pernah warna saja.
 */
const C = {
  series: '#257de0',
  track: '#cce3fd',
  good: '#0aac23',
  critical: '#dc3c3d',
  grid: '#e7e7e7',
  axis: '#c2c2c2',
  ink: '#191919',
  inkSecondary: '#666666',
  surface: '#ffffff',
};

interface ResultAnalysisProps {
  analysis: SessionAnalysis;
  ranking: RankingInfo | null;
  history: ScoreHistoryPoint[];
}

export default function ResultAnalysis({ analysis, ranking, history }: ResultAnalysisProps) {
  if (analysis.subtests.length === 0) return null;

  return (
    <section aria-labelledby="analisis-title" className="space-y-4">
      <h3 id="analisis-title" className="font-extrabold text-lg text-gray-900">
        Analisis hasil
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatusCard passed={analysis.skdPassed} subtests={analysis.subtests} />
        <RankingCard ranking={ranking} />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 space-y-5">
        <div>
          <h4 className="font-extrabold text-gray-900">Nilai per subtes</h4>
          <p className="text-xs text-gray-500">
            Garis tegak menandai ambang batas (passing grade). Semua subtes harus mencapai ambang batasnya.
          </p>
        </div>
        {analysis.subtests.map((s) => (
          <SubtestMeter key={s.subtest} item={s} />
        ))}
        {analysis.subtests.some((s) => s.passingGradeAdjusted) && (
          <p className="text-xs text-gray-500">
            * Jumlah soal paket ini berbeda dari format resmi SKD, jadi ambang batas disesuaikan secara proporsional.
          </p>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <TopicBars topics={analysis.topics} weakest={analysis.weakestTopics} />
        <TrendChart history={history} />
      </div>
    </section>
  );
}

function StatusIcon({ ok }: { ok: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
      style={{ backgroundColor: ok ? C.good : C.critical }}
    >
      {ok ? '✓' : '✕'}
    </span>
  );
}

function StatusCard({ passed, subtests }: { passed: boolean; subtests: SubtestAnalysis[] }) {
  const failed = subtests.filter((s) => !s.passed);
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="text-xs font-bold text-gray-500">Status ambang batas SKD</div>
      <div className="mt-2 flex items-center gap-2">
        <StatusIcon ok={passed} />
        <span className="text-xl font-black text-gray-900">{passed ? 'Lulus ambang batas' : 'Belum lulus ambang batas'}</span>
      </div>
      <p className="mt-2 text-sm text-gray-600">
        {passed
          ? 'Semua subtes mencapai ambang batas. Pertahankan dan tingkatkan total skor Anda untuk bersaing di peringkat.'
          : `Masih di bawah ambang batas: ${failed
              .map((s) => `${s.subtest} (kurang ${s.passingGrade - s.score} poin)`)
              .join(', ')}.`}
      </p>
    </div>
  );
}

function RankingCard({ ranking }: { ranking: RankingInfo | null }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="text-xs font-bold text-gray-500">Peringkat di paket ini</div>
      {ranking ? (
        <>
          <div className="mt-2 text-gray-900">
            <span className="text-3xl font-black">#{ranking.rank}</span>
            <span className="ml-2 text-sm font-semibold text-gray-600">dari {ranking.participants} peserta</span>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            {ranking.betterThanPercent === null
              ? 'Anda peserta pertama di paket ini. Peringkat akan terisi saat peserta lain ikut.'
              : `Skor Anda lebih tinggi dari ${ranking.betterThanPercent}% peserta lain (dibanding skor terbaik masing-masing).`}
          </p>
        </>
      ) : (
        <p className="mt-2 text-sm text-gray-600">Peringkat tidak tersedia untuk sesi ini.</p>
      )}
    </div>
  );
}

function SubtestMeter({ item }: { item: SubtestAnalysis }) {
  const pct = (v: number) => (item.maxScore > 0 ? Math.min(100, (v / item.maxScore) * 100) : 0);
  const isTkp = item.subtest === 'TKP';
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="font-bold text-sm text-gray-900">{item.label}</div>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-black text-gray-900">{item.score}</span>
          <span className="text-gray-500">/ {item.maxScore}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-800">
            <StatusIcon ok={item.passed} />
            {item.passed ? 'Lulus' : 'Belum'}
          </span>
        </div>
      </div>
      <div
        className="relative mt-2 h-2 rounded-full"
        style={{ backgroundColor: C.track }}
        role="meter"
        aria-valuemin={0}
        aria-valuemax={item.maxScore}
        aria-valuenow={item.score}
        aria-label={`${item.subtest}: ${item.score} dari ${item.maxScore}, ambang batas ${item.passingGrade}`}
      >
        <div className="h-2 rounded-full" style={{ width: `${pct(item.score)}%`, backgroundColor: C.series }} />
        <div
          aria-hidden="true"
          className="absolute -top-1 h-4 w-0.5 rounded"
          style={{ left: `calc(${pct(item.passingGrade)}% - 1px)`, backgroundColor: C.ink }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs text-gray-500">
        <span>
          {isTkp ? `${item.answered}/${item.questions} terjawab` : `${item.correct}/${item.questions} benar`}
        </span>
        <span>
          Ambang batas {item.passingGrade}
          {item.passingGradeAdjusted ? '*' : ''}
        </span>
      </div>
    </div>
  );
}

function TopicBars({ topics, weakest }: { topics: TopicAnalysis[]; weakest: TopicAnalysis[] }) {
  const weakIds = new Set(weakest.map((t) => t.name));
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
      <h4 className="font-extrabold text-gray-900">Penguasaan per topik</h4>
      <p className="text-xs text-gray-500">Persentase skor yang diraih dari skor maksimal tiap topik, terlemah di atas.</p>
      <ul className="mt-4 space-y-3">
        {topics.map((t) => (
          <li key={`${t.categoryId}-${t.name}`} title={`${t.name}: ${t.score}/${t.maxScore} poin (${t.percent}%)`}>
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-gray-800 truncate">
                <span className="text-xs font-bold text-gray-500 mr-1.5">{t.subtest}</span>
                {t.name}
              </span>
              {weakIds.has(t.name) && (
                <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-bold text-gray-700">
                  Perlu latihan
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-3 flex-1">
                <div
                  className="h-3 rounded-r"
                  style={{ width: `${Math.max(t.percent, 0.5)}%`, backgroundColor: C.series }}
                />
              </div>
              <span className="w-10 text-right text-xs font-bold text-gray-800 tabular-nums">{t.percent}%</span>
            </div>
          </li>
        ))}
      </ul>
      {weakest.length > 0 && (
        <Link
          to="/simulasi"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
        >
          Uji lagi di try out berikutnya →
        </Link>
      )}
    </div>
  );
}

/** Sumbu Y dengan 4 interval bulat (mis. 0/50/100/150/200). */
function niceTicks(v: number): number[] {
  const step = [25, 50, 100, 150, 200].find((s) => s * 4 >= v) ?? Math.ceil(v / 400) * 100;
  return [0, 1, 2, 3, 4].map((k) => k * step);
}

function TrendChart({ history }: { history: ScoreHistoryPoint[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(480);
  const [active, setActive] = useState<number | null>(null);
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(240, entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const header = (
    <div className="flex items-start justify-between gap-2">
      <div>
        <h4 className="font-extrabold text-gray-900">Perkembangan skor</h4>
        <p className="text-xs text-gray-500">Total skor {history.length} ujian simulasi terakhir Anda.</p>
      </div>
      {history.length >= 2 && (
        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          className="shrink-0 rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-bold text-gray-700 hover:bg-gray-50"
        >
          {showTable ? 'Lihat grafik' : 'Lihat tabel'}
        </button>
      )}
    </div>
  );

  if (history.length < 2) {
    return (
      <div ref={wrapRef} className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
        {header}
        <p className="mt-6 text-sm text-gray-600">
          Grafik muncul setelah Anda menyelesaikan minimal 2 ujian simulasi. Ikuti paket berikutnya untuk melihat
          perkembangan Anda.
        </p>
      </div>
    );
  }

  const height = 200;
  const pad = { top: 16, right: 44, bottom: 28, left: 40 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const ticks = niceTicks(Math.max(...history.map((h) => h.score)));
  const yMax = ticks[ticks.length - 1];
  const x = (i: number) => pad.left + (history.length === 1 ? innerW / 2 : (i / (history.length - 1)) * innerW);
  const y = (v: number) => pad.top + innerH - (v / yMax) * innerH;
  const path = history.map((h, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(h.score)}`).join(' ');
  const last = history.length - 1;

  const nearest = (clientX: number, rect: DOMRect) => {
    const px = clientX - rect.left - pad.left;
    const i = Math.round((px / innerW) * (history.length - 1));
    return Math.max(0, Math.min(last, i));
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => setActive(nearest(e.clientX, e.currentTarget.getBoundingClientRect()));
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === 'ArrowLeft') setActive((a) => Math.max(0, (a ?? last) - 1));
    if (e.key === 'ArrowRight') setActive((a) => Math.min(last, (a ?? -1) + 1));
  };
  const point = active !== null ? history[active] : null;

  return (
    <div ref={wrapRef} className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
      {header}
      {showTable ? (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-500">
              <th className="py-1 font-bold">Ujian</th>
              <th className="py-1 font-bold">Selesai</th>
              <th className="py-1 text-right font-bold">Skor</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h) => (
              <tr key={h.session_id} className="border-t border-gray-100">
                <td className="py-1.5 font-semibold text-gray-800">
                  {h.title}
                  {h.is_current ? ' (sesi ini)' : ''}
                </td>
                <td className="py-1.5 text-gray-600">{h.finished_at}</td>
                <td className="py-1.5 text-right font-bold text-gray-900 tabular-nums">{h.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative mt-3">
          <svg
            width={width}
            height={height}
            className="block max-w-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
            role="img"
            aria-label={`Grafik perkembangan skor: ${history.map((h) => h.score).join(', ')}. Gunakan panah kiri/kanan untuk detail.`}
            tabIndex={0}
            onPointerMove={onMove}
            onPointerLeave={() => setActive(null)}
            onKeyDown={onKey}
            onBlur={() => setActive(null)}
          >
            {ticks.map((t) => (
              <g key={t}>
                <line
                  x1={pad.left}
                  x2={width - pad.right}
                  y1={y(t)}
                  y2={y(t)}
                  stroke={t === 0 ? C.axis : C.grid}
                  strokeWidth={1}
                />
                <text x={pad.left - 6} y={y(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={C.inkSecondary} style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {t}
                </text>
              </g>
            ))}
            {history.map((h, i) => (
              <text key={h.session_id} x={x(i)} y={height - 8} textAnchor="middle" fontSize={11} fill={C.inkSecondary}>
                {`#${i + 1}`}
              </text>
            ))}
            <path d={`${path} L${x(last)},${y(0)} L${x(0)},${y(0)} Z`} fill={C.series} fillOpacity={0.1} />
            <path d={path} fill="none" stroke={C.series} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            {active !== null && (
              <line x1={x(active)} x2={x(active)} y1={pad.top} y2={pad.top + innerH} stroke={C.axis} strokeWidth={1} />
            )}
            {history.map((h, i) =>
              h.is_current || i === active ? (
                <circle key={h.session_id} cx={x(i)} cy={y(h.score)} r={5} fill={C.series} stroke={C.surface} strokeWidth={2} />
              ) : null
            )}
            <text x={x(last) + 8} y={y(history[last].score)} dy="0.32em" fontSize={12} fontWeight={700} fill={C.ink}>
              {history[last].score}
            </text>
          </svg>
          {point && active !== null && (
            <div
              className="pointer-events-none absolute z-10 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-md"
              style={{
                left: Math.min(Math.max(x(active) - 80, 0), width - 160),
                top: Math.max(y(point.score) - 76, 0),
                width: 160,
              }}
            >
              <div className="text-base font-black text-gray-900">{point.score}</div>
              <div className="text-xs font-semibold text-gray-700 truncate">{point.title}</div>
              <div className="text-[11px] text-gray-500">{point.finished_at}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
