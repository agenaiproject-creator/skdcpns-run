import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExamReview from '../../components/ExamReview';
import ResultAnalysis from '../../components/ResultAnalysis';
import { apiFetch } from '../../lib/api';
import type { RankingInfo, SessionAnalysis } from '../../../shared/analysis';
import type { ExamAnswerItem, ScoreHistoryPoint, SimulationReviewInfo } from '../../../shared/types';

interface ReviewResponse {
  redirect_show?: boolean;
  session?: SimulationReviewInfo;
  answers?: ExamAnswerItem[];
  analysis?: SessionAnalysis;
  ranking?: RankingInfo | null;
  history?: ScoreHistoryPoint[];
}

interface ReviewData {
  session: SimulationReviewInfo;
  answers: ExamAnswerItem[];
  analysis?: SessionAnalysis;
  ranking: RankingInfo | null;
  history: ScoreHistoryPoint[];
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
          });
        }
      })
      .catch(() => navigate('/simulasi'));
  }, [sessionId, navigate]);

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat hasil simulasi...</div>;
  }

  return (
    <ExamReview
      title={data.session.simulation_title}
      backLink="/simulasi"
      backLabel="Kembali ke Ujian Simulasi"
      score={data.session.score}
      correctCount={data.session.correct_answers_count}
      totalQuestions={data.session.total_questions}
      durationTaken={data.session.duration_taken}
      finishedAt={data.session.finished_at}
      passingScore={data.session.passing_score}
      isPassed={data.session.is_passed}
      answers={data.answers}
      analysis={
        data.analysis ? (
          <ResultAnalysis analysis={data.analysis} ranking={data.ranking} history={data.history} />
        ) : undefined
      }
    />
  );
}
