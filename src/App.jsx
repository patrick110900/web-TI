import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import ProgramDetail from './pages/ProgramDetail';
import Activities from './pages/Activities';
import ActivityDetail from './pages/ActivityDetail';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import Research from './pages/Research';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Admin routes - no layout */}
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Public routes - with layout */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/programs" element={<Layout><Programs /></Layout>} />
          <Route path="/programs/:id" element={<Layout><ProgramDetail /></Layout>} />
          <Route path="/activities" element={<Layout><Activities /></Layout>} />
          <Route path="/activities/:id" element={<Layout><ActivityDetail /></Layout>} />
          <Route path="/articles" element={<Layout><Articles /></Layout>} />
          <Route path="/articles/:id" element={<Layout><ArticleDetail /></Layout>} />
          <Route path="/research" element={<Layout><Research /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />

          {/* 404 */}
          <Route path="*" element={
            <Layout>
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div className="text-8xl mb-6">🏗️</div>
                <h1 className="text-3xl font-bold font-heading text-primary mb-3">Halaman Tidak Ditemukan</h1>
                <p className="text-gray-400 mb-6">Halaman yang Anda cari tidak tersedia.</p>
                <a href="/" className="btn-primary">← Kembali ke Beranda</a>
              </div>
            </Layout>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
