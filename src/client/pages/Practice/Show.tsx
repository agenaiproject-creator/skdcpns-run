import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExamRunner from '../../components/ExamRunner';
import { apiFetch } from '../../lib/api';
import type { ExamAnswerItem, PracticeSessionInfo } from '../../../shared/types';

export default function PracticeShow() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<{ session: PracticeSessionInfo; answers: ExamAnswerItem[] } | null>(null);

  useEffect(() => {
    apiFetch<{
      redirect_review?: boolean;
      session?: PracticeSessionInfo;
      answers?: ExamAnswerItem[];
    }>(`/api/practice/${sessionId}`)
      .then((res) => {
        if (res.redirect_review) {
          navigate(`/latihan/${sessionId}/review`, { replace: true });
          return;
        }
        if (res.session && res.answers) {
          setData({ session: res.session, answers: res.answers });
        }
      })
      .catch(() => navigate('/latihan'));
  }, [sessionId, navigate]);

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat ruang ujian...</div>;
  }

  return (
    <ExamRunner
      title={data.session.category_name}
      sessionId={data.session.id}
      initialRemainingSeconds={data.session.remaining_seconds}
      initialAnswers={data.answers}
      answerEndpoint={`/api/practice/${data.session.id}/answer`}
      finishEndpoint={`/api/practice/${data.session.id}/finish`}
      onFinished={() => navigate(`/latihan/${data.session.id}/review`, { replace: true })}
    />
  );
}
