import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { loginUser } from '../services/authService';

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      await loginUser(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.code === 'auth/invalid-credential'
        ? 'Email atau password salah. Coba lagi.'
        : err.code === 'auth/too-many-requests'
        ? 'Terlalu banyak percobaan. Tunggu beberapa saat.'
        : 'Login gagal. Pastikan Firebase sudah dikonfigurasi.';
      setError(msg);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-4 relative overflow-hidden">
      {/* BG orbs */}
      <div className="absolute w-[500px] h-[500px] bg-teal/10 rounded-full blur-[100px] -top-40 -left-20 animate-orb-float" />
      <div className="absolute w-[400px] h-[400px] bg-violet/12 rounded-full blur-[80px] bottom-0 right-0 animate-orb-float" style={{animationDelay:'4s'}} />
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage:'linear-gradient(rgba(0,198,190,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,198,190,0.06) 1px,transparent 1px)',
        backgroundSize:'50px 50px'
      }} />

      <motion.div
        initial={{opacity:0,y:30,scale:0.96}}
        animate={{opacity:1,y:0,scale:1}}
        transition={{duration:0.5,ease:[0.22,1,0.36,1]}}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8
                        shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-grad-teal rounded-2xl flex items-center justify-center
                            shadow-glow-teal mx-auto mb-4">
              <span className="font-heading font-black text-navy text-xl">TI</span>
            </div>
            <h1 className="font-heading text-2xl font-black text-white mb-1">Admin Login</h1>
            <p className="text-white/40 text-sm">SI-TI UNPATTI Dashboard</p>
          </div>

          {error && (
            <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}
              className="bg-coral/10 border border-coral/25 text-coral text-sm px-4 py-3 rounded-xl mb-5">
              ⚠️ {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              {id:'email', label:'Email Admin', type:'email', ph:'admin@ti.unpatti.ac.id'},
              {id:'password', label:'Password', type:'password', ph:'••••••••'},
            ].map(f => (
              <div key={f.id}>
                <label className="block text-white/50 text-sm font-medium mb-2">{f.label}</label>
                <input type={f.type} required placeholder={f.ph}
                  value={form[f.id]} onChange={e => setForm({...form,[f.id]:e.target.value})}
                  className="w-full bg-white/5 border border-white/12 rounded-xl px-4 py-3 text-sm
                             text-white placeholder-white/25 focus:outline-none focus:border-teal/50
                             focus:bg-teal/5 transition-all"
                />
              </div>
            ))}
            <button type="submit" disabled={loading}
              className="w-full bg-grad-teal text-navy font-heading font-black text-sm py-4 rounded-xl
                         shadow-glow-teal hover:shadow-[0_0_50px_rgba(0,198,190,0.5)] hover:scale-[1.02]
                         transition-all mt-2 disabled:opacity-60">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                  Masuk...
                </span>
              ) : 'Masuk ke Dashboard →'}
            </button>
          </form>

          <div className="mt-5 bg-teal/8 border border-teal/15 rounded-xl p-4">
            <p className="text-teal/80 text-xs font-heading font-bold mb-1">ℹ️ Setup Firebase</p>
            <p className="text-white/35 text-xs">Buat project di Firebase Console, aktifkan Email Auth, lalu isi file .env dengan kredensial Anda.</p>
          </div>

          <div className="mt-5 text-center">
            <Link to="/" className="text-white/30 hover:text-teal text-sm transition-colors">
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
