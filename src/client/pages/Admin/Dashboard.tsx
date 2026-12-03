import { Link } from 'react-router-dom';
import AuthenticatedLayout from '../../layouts/AuthenticatedLayout';

export default function AdminDashboard() {
  return (
    <AuthenticatedLayout header={<h2 className="font-bold text-xl text-gray-800">Admin Dashboard</h2>}>
      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-2xl font-black text-gray-900">Selamat Datang, Admin CBT & Live Quiz!</h3>
            <p className="text-sm text-gray-500 mt-1">
              Berjalan 100% di Cloudflare Workers + D1 + Durable Objects WebSocket.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl text-center flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center mx-auto mb-3 text-xl">
                  📝
                </div>
                <h4 className="font-bold text-indigo-900 text-lg">Bank Soal CBT</h4>
                <p className="text-xs text-gray-500 mt-1 mb-4">Kelola 600+ butir soal SKD, figural SVG, dan pembahasan.</p>
              </div>
              <Link to="/admin/questions" className="w-full inline-block px-4 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700">
                Kelola Bank Soal
              </Link>
            </div>

            <div className="bg-purple-50 border border-purple-100 p-6 rounded-2xl text-center flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center mx-auto mb-3 text-xl">
                  🎯
                </div>
                <h4 className="font-bold text-purple-900 text-lg">Paket Try Out</h4>
                <p className="text-xs text-gray-500 mt-1 mb-4">Buat paket try out SKD, tampilkan di Landing Page, atur token & passing grade.</p>
              </div>
              <Link to="/admin/simulations" className="w-full inline-block px-4 py-2.5 bg-purple-600 text-white text-sm font-bold rounded-xl hover:bg-purple-700">
                Kelola Paket Try Out
              </Link>
            </div>

            <div className="bg-fuchsia-50 border-2 border-fuchsia-200 p-6 rounded-2xl text-center flex flex-col justify-between relative">
              <span className="absolute top-2 right-2 px-2 py-0.5 bg-fuchsia-600 text-white text-[10px] font-extrabold rounded-full">
                WEBSOCKET
              </span>
              <div>
                <div className="w-12 h-12 bg-gradient-to-br from-fuchsia-600 to-indigo-600 text-white rounded-xl flex items-center justify-center mx-auto mb-3 text-xl">
                  ⚡
                </div>
                <h4 className="font-bold text-fuchsia-900 text-lg">Live Quiz (Kahoot)</h4>
                <p className="text-xs text-gray-500 mt-1 mb-4">Kelola Bank Soal Kahoot & buka Event Room real-time pakai PIN!</p>
              </div>
              <div className="space-y-2">
                <Link to="/admin/live-quiz" className="w-full inline-block px-4 py-2 bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white text-sm font-bold rounded-xl">
                  ⚡ Event Live Quiz
                </Link>
                <Link to="/admin/live-quiz-questions" className="w-full inline-block px-4 py-2 bg-white border border-fuchsia-300 text-fuchsia-700 text-xs font-bold rounded-xl">
                  🎨 Bank Soal Kahoot
                </Link>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl text-center flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-amber-600 text-white rounded-xl flex items-center justify-center mx-auto mb-3 text-xl">
                  🏆
                </div>
                <h4 className="font-bold text-amber-900 text-lg">Hasil & Leaderboard</h4>
                <p className="text-xs text-gray-500 mt-1 mb-4">Pantau nilai peserta, kelulusan passing grade, dan peringkat.</p>
              </div>
              <Link to="/admin/simulations" className="w-full inline-block px-4 py-2.5 bg-amber-600 text-white text-sm font-bold rounded-xl hover:bg-amber-700">
                Lihat Rekap Hasil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
