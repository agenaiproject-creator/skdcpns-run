import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LIVE_QUIZ_ENABLED } from '../shared/features';

import Welcome from './pages/Welcome';
import Login from './pages/Auth/Login';
import AdminLogin from './pages/Auth/AdminLogin';
import Register from './pages/Auth/Register';
import LegalPage from './pages/Legal';
import ProfileEdit from './pages/Profile/Edit';
import ParticipantHome from './pages/Participant/Home';
import ParticipantResources from './pages/Participant/Resources';
import ParticipantHelp from './pages/Participant/Help';

import PracticeIndex from './pages/Practice/Index';
import PracticeShow from './pages/Practice/Show';
import PracticeReview from './pages/Practice/Review';

import SimulationIndex from './pages/Simulation/Index';
import SimulationShow from './pages/Simulation/Show';
import SimulationReview from './pages/Simulation/Review';

import LiveQuizIndex from './pages/LiveQuiz/Index';
import LiveQuizPlay from './pages/LiveQuiz/Play';

import AdminDashboard from './pages/Admin/Dashboard';
import AdminQuestionsIndex from './pages/Admin/Questions/Index';
import AdminQuestionForm from './pages/Admin/Questions/Form';
import AdminQuestionsImport from './pages/Admin/Questions/Import';
import AdminSimulationsIndex from './pages/Admin/Simulations/Index';
import AdminSimulationForm from './pages/Admin/Simulations/Form';
import AdminSimulationLeaderboard from './pages/Admin/Simulations/Leaderboard';
import AdminSimulationAccess from './pages/Admin/Simulations/Access';
import AdminUsersIndex from './pages/Admin/Users/Index';
import AdminSalesIndex from './pages/Admin/Sales/Index';
import SimulationRanking from './pages/Simulation/Ranking';
import AdminUserShow from './pages/Admin/Users/Show';
import AdminLiveQuizQuestionsIndex from './pages/Admin/LiveQuizQuestions/Index';
import AdminLiveQuizQuestionForm from './pages/Admin/LiveQuizQuestions/Form';
import AdminLiveQuizIndex from './pages/Admin/LiveQuiz/Index';
import AdminLiveQuizCreate from './pages/Admin/LiveQuiz/Create';
import AdminLiveQuizHost from './pages/Admin/LiveQuiz/Host';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Memuat...</div>;
  if (!user) return <Navigate to="/" replace />;
  if (user.role !== 'admin') return <Navigate to="/home" replace />;
  return <>{children}</>;
}

function DashboardRedirect() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/home'} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/kendali-7m9q2x" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/syarat-ketentuan" element={<LegalPage doc="terms" />} />
          <Route path="/kebijakan-privasi" element={<LegalPage doc="privacy" />} />
          <Route path="/kebijakan-refund" element={<LegalPage doc="refund" />} />
          <Route path="/dashboard" element={<DashboardRedirect />} />

          {/* Route Peserta */}
          <Route path="/home" element={<ProtectedRoute><ParticipantHome /></ProtectedRoute>} />
          <Route path="/resources" element={<ProtectedRoute><ParticipantResources /></ProtectedRoute>} />
          <Route path="/bantuan" element={<ProtectedRoute><ParticipantHelp /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfileEdit /></ProtectedRoute>} />
          {/* Modul latihan hanya untuk admin (peserta diarahkan ke Try Out) */}
          <Route path="/latihan" element={<AdminRoute><PracticeIndex /></AdminRoute>} />
          <Route path="/latihan/:sessionId" element={<AdminRoute><PracticeShow /></AdminRoute>} />
          <Route path="/latihan/:sessionId/review" element={<AdminRoute><PracticeReview /></AdminRoute>} />

          <Route path="/simulasi" element={<ProtectedRoute><SimulationIndex /></ProtectedRoute>} />
          <Route path="/simulasi/:sessionId" element={<ProtectedRoute><SimulationShow /></ProtectedRoute>} />
          <Route path="/simulasi/:sessionId/review" element={<ProtectedRoute><SimulationReview /></ProtectedRoute>} />
          <Route path="/simulasi/paket/:simulationId/ranking" element={<ProtectedRoute><SimulationRanking /></ProtectedRoute>} />

          {LIVE_QUIZ_ENABLED ? (
            <>
              <Route path="/live-quiz" element={<ProtectedRoute><LiveQuizIndex /></ProtectedRoute>} />
              <Route path="/live-quiz/:roomId/play" element={<ProtectedRoute><LiveQuizPlay /></ProtectedRoute>} />
            </>
          ) : (
            <Route path="/live-quiz/*" element={<Navigate to="/simulasi" replace />} />
          )}

          {/* Route Admin */}
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/questions" element={<AdminRoute><AdminQuestionsIndex /></AdminRoute>} />
          <Route path="/admin/questions/create" element={<AdminRoute><AdminQuestionForm /></AdminRoute>} />
          <Route path="/admin/questions/import" element={<AdminRoute><AdminQuestionsImport /></AdminRoute>} />
          <Route path="/admin/questions/:id/edit" element={<AdminRoute><AdminQuestionForm /></AdminRoute>} />

          <Route path="/admin/simulations" element={<AdminRoute><AdminSimulationsIndex /></AdminRoute>} />
          <Route path="/admin/simulations/create" element={<AdminRoute><AdminSimulationForm /></AdminRoute>} />
          <Route path="/admin/simulations/:id" element={<AdminRoute><AdminSimulationLeaderboard /></AdminRoute>} />
          <Route path="/admin/simulations/:id/akses" element={<AdminRoute><AdminSimulationAccess /></AdminRoute>} />
          <Route path="/admin/peserta" element={<AdminRoute><AdminUsersIndex /></AdminRoute>} />
          <Route path="/admin/penjualan" element={<AdminRoute><AdminSalesIndex /></AdminRoute>} />
          <Route path="/admin/peserta/:id" element={<AdminRoute><AdminUserShow /></AdminRoute>} />
          <Route path="/admin/simulations/:id/edit" element={<AdminRoute><AdminSimulationForm /></AdminRoute>} />

          {LIVE_QUIZ_ENABLED ? (
            <>
              <Route path="/admin/live-quiz-questions" element={<AdminRoute><AdminLiveQuizQuestionsIndex /></AdminRoute>} />
              <Route path="/admin/live-quiz-questions/create" element={<AdminRoute><AdminLiveQuizQuestionForm /></AdminRoute>} />
              <Route path="/admin/live-quiz-questions/:id/edit" element={<AdminRoute><AdminLiveQuizQuestionForm /></AdminRoute>} />

              <Route path="/admin/live-quiz" element={<AdminRoute><AdminLiveQuizIndex /></AdminRoute>} />
              <Route path="/admin/live-quiz/create" element={<AdminRoute><AdminLiveQuizCreate /></AdminRoute>} />
              <Route path="/admin/live-quiz/:roomId/host" element={<AdminRoute><AdminLiveQuizHost /></AdminRoute>} />
            </>
          ) : (
            <>
              <Route path="/admin/live-quiz/*" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/live-quiz-questions/*" element={<Navigate to="/admin/dashboard" replace />} />
            </>
          )}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
