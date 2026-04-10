// Activities.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ACTIVITIES_DATA } from '../utils/realData';
import ContentCard from '../components/cards/ContentCard';
import { CardSkeleton } from '../components/ui/Skeleton';

export default function Activities() {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Semua');
  const cats = ['Semua', ...new Set(ACTIVITIES_DATA.map(a => a.category))];
  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t); }, []);
  const filtered = filter === 'Semua' ? ACTIVITIES_DATA : ACTIVITIES_DATA.filter(a => a.category === filter);

  return (
    <div className="bg-navy min-h-screen">
      <div className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-amber/8 rounded-full blur-[80px] -top-20 left-1/4 animate-orb-float" />
        </div>
        <div className="relative z-10 text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
            <span className="text-amber text-xs font-heading font-bold uppercase tracking-widest block mb-4">Kegiatan</span>
            <h1 className="font-heading text-5xl font-black text-white mb-3">Aktivitas & Kegiatan</h1>
            <p className="text-white/40 max-w-lg mx-auto">Dokumentasi kegiatan akademik, penelitian, dan pengabdian masyarakat</p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex flex-wrap gap-2 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all
                ${filter === c ? 'bg-grad-amber text-navy shadow-glow-amber' : 'bg-white/5 border border-white/10 text-white/55 hover:border-amber/30 hover:text-amber'}`}>
              {c}
            </button>
          ))}
        </div>
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{[...Array(4)].map((_,i) => <CardSkeleton key={i} />)}</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((act,i) => <ContentCard key={act.id} item={act} basePath="activities" index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
