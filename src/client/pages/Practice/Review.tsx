import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExamReview from '../../components/ExamReview';
import { apiFetch } from '../../lib/api';
import type { ExamAnswerItem, PracticeReviewInfo } from '../../../shared/types';

export default function PracticeReview() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<{ session: PracticeReviewInfo; answers: ExamAnswerItem[] } | null>(null);

  useEffect(() => {
    apiFetch<{ redirect_show?: boolean; session?: PracticeReviewInfo; answers?: ExamAnswerItem[] }>(
      `/api/practice/${sessionId}/review`
    )
      .then((res) => {
        if (res.redirect_show) {
          navigate(`/latihan/${sessionId}`, { replace: true });
          return;
        }
        if (res.session && res.answers) {
          setData({ session: res.session, answers: res.answers });
        }
      })
      .catch(() => navigate('/latihan'));
  }, [sessionId, navigate]);

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat pembahasan...</div>;
  }

  return (
    <ExamReview
      title={data.session.category_name}
      backLink="/latihan"
      backLabel="Kembali ke Modul Latihan"
      score={data.session.score}
      correctCount={data.session.correct_answers_count}
      totalQuestions={data.session.total_questions}
      durationTaken={data.session.duration_taken}
      finishedAt={data.session.finished_at}
      answers={data.answers}
    />
  );
}
