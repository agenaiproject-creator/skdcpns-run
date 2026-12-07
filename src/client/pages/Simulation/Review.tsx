import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ExamReview from '../../components/ExamReview';
import ResultAnalysis from '../../components/ResultAnalysis';
import { apiFetch } from '../../lib/api';
import type { RankingInfo, SessionAnalysis } from '../../../shared/analysis';
import type { ExamAnswerItem, ScoreHistoryPoint, SimulationReviewInfo } from '../../../shared/types';
import { formatWib } from '../../../shared/datetime';

interface ReviewResponse {
  redirect_show?: boolean;
  session?: SimulationReviewInfo;
  answers?: ExamAnswerItem[];
  analysis?: SessionAnalysis;
  ranking?: RankingInfo | null;
  history?: ScoreHistoryPoint[];
  review_locked?: boolean;
  review_available_at?: string | null;
}

interface ReviewData {
  session: SimulationReviewInfo;
  answers: ExamAnswerItem[];
  analysis?: SessionAnalysis;
  ranking: RankingInfo | null;
  history: ScoreHistoryPoint[];
  reviewLocked: boolean;
  reviewAvailableAt: string | null;
}

export default function SimulationReview() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<ReviewData | null>(null);

  useEffect(() => {
    apiFetch<ReviewResponse>(`/api/simulations/${sessionId}/review`)
      .then((res) => {
        if (res.redirect_show) {
          navigate(`/simulasi/${sessionId}`, { replace: true });
          return;
        }
        if (res.session && res.answers) {
          setData({
            session: res.session,
            answers: res.answers,
            analysis: res.analysis,
            ranking: res.ranking ?? null,
            history: res.history ?? [],
            reviewLocked: Boolean(res.review_locked),
            reviewAvailableAt: res.review_available_at ?? null,
          });
        }
      })
      .catch(() => navigate('/simulasi'));
  }, [sessionId, navigate]);

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat hasil simulasi...</div>;
  }

  const simId = data.session.simulation_id;
  const rankingLink = simId ? (
    <Link
      to={`/simulasi/paket/${simId}/ranking`}
      className="inline-block rounded-xl bg-purple-600 px-4 py-2 text-sm font-bold text-white hover:bg-purple-700"
    >
      🏆 Lihat Ranking Nasional
    </Link>
  ) : null;

  return (
    <ExamReview
      title={data.session.simulation_title}
      backLink="/simulasi"
      backLabel="Kembali ke Try Out"
      score={data.session.score}
      correctCount={data.session.correct_answers_count}
      totalQuestions={data.session.total_questions}
      durationTaken={data.session.duration_taken}
      finishedAt={data.session.finished_at}
      passingScore={data.session.passing_score}
      isPassed={data.session.is_passed}
      answers={data.answers}
      analysis={
        <>
          {data.analysis && <ResultAnalysis analysis={data.analysis} ranking={data.ranking} history={data.history} />}
          {!data.reviewLocked && rankingLink && <div>{rankingLink}</div>}
        </>
      }
      answersLocked={
        data.reviewLocked ? (
          <div className="rounded-2xl border-2 border-dashed border-purple-200 bg-white p-8 text-center space-y-3">
            <div className="text-3xl" aria-hidden="true">
              🔒
            </div>
            <h3 className="text-lg font-black text-gray-900">Pembahasan dibuka setelah event selesai</h3>
            <p className="text-sm text-gray-600 max-w-lg mx-auto">
              Agar adil bagi peserta yang belum mengerjakan, kunci jawaban dan pembahasan baru bisa dilihat
              {data.reviewAvailableAt
                ? ` mulai ${formatWib(data.reviewAvailableAt, {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}`
                : ' setelah jadwal berakhir'}
              . Skor dan analisis Anda di atas sudah final.
            </p>
            {rankingLink}
          </div>
        ) : undefined
      }
    />
  );
}
