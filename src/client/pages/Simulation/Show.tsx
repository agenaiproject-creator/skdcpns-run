import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExamRunner from '../../components/ExamRunner';
import { apiFetch } from '../../lib/api';
import type { ExamAnswerItem, SimulationSessionInfo } from '../../../shared/types';

export default function SimulationShow() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<{ session: SimulationSessionInfo; answers: ExamAnswerItem[] } | null>(null);

  useEffect(() => {
    apiFetch<{
      redirect_review?: boolean;
      session?: SimulationSessionInfo;
      answers?: ExamAnswerItem[];
    }>(`/api/simulations/${sessionId}`)
      .then((res) => {
        if (res.redirect_review) {
          navigate(`/simulasi/${sessionId}/review`, { replace: true });
          return;
        }
        if (res.session && res.answers) {
          setData({ session: res.session, answers: res.answers });
        }
      })
      .catch(() => navigate('/simulasi'));
  }, [sessionId, navigate]);

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat ujian simulasi...</div>;
  }

  return (
    <ExamRunner
      title={data.session.simulation_title}
      sessionId={data.session.id}
      initialRemainingSeconds={data.session.remaining_seconds}
      initialAnswers={data.answers}
      answerEndpoint={`/api/simulations/${data.session.id}/answer`}
      finishEndpoint={`/api/simulations/${data.session.id}/finish`}
      onFinished={() => navigate(`/simulasi/${data.session.id}/review`, { replace: true })}
    />
  );
}
