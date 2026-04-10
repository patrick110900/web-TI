import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { logoutUser } from '../../services/authService';

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/about', label: 'Tentang' },
  { to: '/programs', label: 'Program' },
  { to: '/activities', label: 'Aktivitas' },
  { to: '/articles', label: 'Artikel' },
  { to: '/research', label: 'Penelitian' },
  { to: '/contact', label: 'Kontak' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setMenuOpen(false), [location]);

  const handleLogout = async () => { await logoutUser(); navigate('/'); };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-48px)] max-w-6xl
                  rounded-2xl px-5 py-3 transition-all duration-300
                  ${scrolled
                    ? 'bg-navy/95 backdrop-blur-2xl border border-teal/20 shadow-[0_8px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(0,198,190,0.08)]'
                    : 'bg-navy/70 backdrop-blur-xl border border-white/6'
                  }`}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-grad-teal flex items-center justify-center
                          shadow-glow-teal group-hover:scale-110 transition-transform duration-300">
            <span className="font-heading font-black text-navy text-xs tracking-tight">TI</span>
          </div>
          <div className="hidden sm:block">
            <div className="font-heading font-bold text-white text-sm leading-none">SI-TI UNPATTI</div>
            <div className="text-white/40 text-[10px] leading-none mt-0.5">Teknik Industri · FATEK</div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200
                ${location.pathname === link.to
                  ? 'bg-teal/15 text-teal border border-teal/25'
                  : 'text-white/60 hover:text-white hover:bg-white/6'
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard" className="text-teal text-sm font-semibold hover:text-cyan transition-colors">
                Dashboard
              </Link>
              <button onClick={handleLogout}
                className="bg-coral/20 border border-coral/30 text-coral text-sm font-semibold
                           px-4 py-2 rounded-xl hover:bg-coral/30 transition-all">
                Keluar
              </button>
            </>
          ) : (
            <Link to="/login"
              className="bg-grad-teal text-navy font-heading font-bold text-sm px-5 py-2.5
                         rounded-xl shadow-glow-teal hover:scale-105 hover:shadow-[0_0_40px_rgba(0,198,190,0.5)]
                         transition-all duration-200">
              Admin ↗
            </Link>
          )}
        </div>

        {/* Burger */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-9 h-9 rounded-xl bg-white/6 border border-white/10
                     flex flex-col items-center justify-center gap-1.5 p-2">
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-3 pt-3 border-t border-white/8 overflow-hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${location.pathname === link.to
                      ? 'bg-teal/15 text-teal'
                      : 'text-white/60 hover:text-white hover:bg-white/6'
                    }`}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-white/8 mt-1">
                {user
                  ? <Link to="/dashboard" className="block px-4 py-3 text-teal text-sm font-semibold">Dashboard →</Link>
                  : <Link to="/login" className="block px-4 py-3 text-teal text-sm font-bold">Admin Login →</Link>
                }
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
