import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ARTICLES_DATA } from '../utils/realData';
import ContentCard from '../components/cards/ContentCard';
import { CardSkeleton } from '../components/ui/Skeleton';

export default function Articles() {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Semua');
  const cats = ['Semua', ...new Set(ARTICLES_DATA.map(a => a.category))];

  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t); }, []);

  const filtered = filter === 'Semua' ? ARTICLES_DATA : ARTICLES_DATA.filter(a => a.category === filter);

  return (
    <div className="bg-navy min-h-screen">
      <div className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-teal/10 rounded-full blur-[80px] -top-20 right-1/4 animate-orb-float" />
        </div>
        <div className="relative z-10 text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-4">Informasi</span>
            <h1 className="font-heading text-5xl font-black text-white mb-3">Artikel & Berita</h1>
            <p className="text-white/40 max-w-lg mx-auto">Informasi terkini seputar Program Studi Teknik Industri UNPATTI</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all
                ${filter === c
                  ? 'bg-grad-teal text-navy shadow-glow-teal'
                  : 'bg-white/5 border border-white/10 text-white/55 hover:border-teal/30 hover:text-teal'}`}>
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_,i) => <CardSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-white/30">
            <div className="text-6xl mb-4">📭</div>
            <p className="font-heading font-bold text-lg text-white/40">Belum ada artikel</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((art,i) => (
              <ContentCard key={art.id} item={art} basePath="articles" index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
