import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Welcome from './pages/Welcome';
import Login from './pages/Auth/Login';
import AdminLogin from './pages/Auth/AdminLogin';
import Register from './pages/Auth/Register';
import ProfileEdit from './pages/Profile/Edit';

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
import AdminSimulationsIndex from './pages/Admin/Simulations/Index';
import AdminSimulationForm from './pages/Admin/Simulations/Form';
import AdminSimulationLeaderboard from './pages/Admin/Simulations/Leaderboard';
import AdminSimulationAccess from './pages/Admin/Simulations/Access';
import AdminUsersIndex from './pages/Admin/Users/Index';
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
  if (user.role !== 'admin') return <Navigate to="/latihan" replace />;
  return <>{children}</>;
}

function DashboardRedirect() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/latihan'} replace />;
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
          <Route path="/dashboard" element={<DashboardRedirect />} />

          {/* Route Peserta */}
          <Route path="/profile" element={<ProtectedRoute><ProfileEdit /></ProtectedRoute>} />
          <Route path="/latihan" element={<ProtectedRoute><PracticeIndex /></ProtectedRoute>} />
          <Route path="/latihan/:sessionId" element={<ProtectedRoute><PracticeShow /></ProtectedRoute>} />
          <Route path="/latihan/:sessionId/review" element={<ProtectedRoute><PracticeReview /></ProtectedRoute>} />

          <Route path="/simulasi" element={<ProtectedRoute><SimulationIndex /></ProtectedRoute>} />
          <Route path="/simulasi/:sessionId" element={<ProtectedRoute><SimulationShow /></ProtectedRoute>} />
          <Route path="/simulasi/:sessionId/review" element={<ProtectedRoute><SimulationReview /></ProtectedRoute>} />

          <Route path="/live-quiz" element={<ProtectedRoute><LiveQuizIndex /></ProtectedRoute>} />
          <Route path="/live-quiz/:roomId/play" element={<ProtectedRoute><LiveQuizPlay /></ProtectedRoute>} />

          {/* Route Admin */}
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/questions" element={<AdminRoute><AdminQuestionsIndex /></AdminRoute>} />
          <Route path="/admin/questions/create" element={<AdminRoute><AdminQuestionForm /></AdminRoute>} />
          <Route path="/admin/questions/:id/edit" element={<AdminRoute><AdminQuestionForm /></AdminRoute>} />

          <Route path="/admin/simulations" element={<AdminRoute><AdminSimulationsIndex /></AdminRoute>} />
          <Route path="/admin/simulations/create" element={<AdminRoute><AdminSimulationForm /></AdminRoute>} />
          <Route path="/admin/simulations/:id" element={<AdminRoute><AdminSimulationLeaderboard /></AdminRoute>} />
          <Route path="/admin/simulations/:id/akses" element={<AdminRoute><AdminSimulationAccess /></AdminRoute>} />
          <Route path="/admin/peserta" element={<AdminRoute><AdminUsersIndex /></AdminRoute>} />
          <Route path="/admin/peserta/:id" element={<AdminRoute><AdminUserShow /></AdminRoute>} />
          <Route path="/admin/simulations/:id/edit" element={<AdminRoute><AdminSimulationForm /></AdminRoute>} />

          <Route path="/admin/live-quiz-questions" element={<AdminRoute><AdminLiveQuizQuestionsIndex /></AdminRoute>} />
          <Route path="/admin/live-quiz-questions/create" element={<AdminRoute><AdminLiveQuizQuestionForm /></AdminRoute>} />
          <Route path="/admin/live-quiz-questions/:id/edit" element={<AdminRoute><AdminLiveQuizQuestionForm /></AdminRoute>} />

          <Route path="/admin/live-quiz" element={<AdminRoute><AdminLiveQuizIndex /></AdminRoute>} />
          <Route path="/admin/live-quiz/create" element={<AdminRoute><AdminLiveQuizCreate /></AdminRoute>} />
          <Route path="/admin/live-quiz/:roomId/host" element={<AdminRoute><AdminLiveQuizHost /></AdminRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
