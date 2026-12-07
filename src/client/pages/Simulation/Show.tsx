import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExamRunner from '../../components/ExamRunner';
import ExamDeviceLock from '../../components/ExamDeviceLock';
import { apiFetch, ApiError } from '../../lib/api';
import type { ExamAnswerItem, SimulationSessionInfo } from '../../../shared/types';

export default function SimulationShow() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<{ session: SimulationSessionInfo; answers: ExamAnswerItem[] } | null>(null);
  const [otherDevice, setOtherDevice] = useState<{ label: string | null } | null>(null);
  // Dinaikkan setiap kali ujian dipindah ke perangkat ini, supaya ExamRunner dimuat ulang dengan data terbaru.
  const [loadKey, setLoadKey] = useState(0);

  const load = useCallback(() => {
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
          setOtherDevice(null);
          setData({ session: res.session, answers: res.answers });
          setLoadKey((k) => k + 1);
        }
      })
      .catch((err) => {
        if (err instanceof ApiError && err.code === 'exam_other_device') {
          setOtherDevice({ label: (err.data.device_label as string | null) ?? null });
          return;
        }
        navigate('/simulasi');
      });
  }, [sessionId, navigate]);

  useEffect(() => {
    load();
  }, [load]);

  if (otherDevice) {
    return (
      <div className="min-h-screen bg-slate-100">
        <ExamDeviceLock
          deviceLabel={otherDevice.label}
          takeOverEndpoint={`/api/simulations/${sessionId}/take-over`}
          onTakenOver={load}
        />
      </div>
    );
  }

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat ujian simulasi...</div>;
  }

  return (
    <ExamRunner
      key={loadKey}
      title={data.session.simulation_title}
      sessionId={data.session.id}
      initialRemainingSeconds={data.session.remaining_seconds}
      initialAnswers={data.answers}
      answerEndpoint={`/api/simulations/${data.session.id}/answer`}
      finishEndpoint={`/api/simulations/${data.session.id}/finish`}
      deviceEndpoint={`/api/simulations/${data.session.id}/device`}
      takeOverEndpoint={`/api/simulations/${data.session.id}/take-over`}
      onTakenOver={load}
      onFinished={() => navigate(`/simulasi/${data.session.id}/review`, { replace: true })}
    />
  );
}
