import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function DetailView({ item, label }) {
  const navigate = useNavigate();
  const [zoomed, setZoomed] = useState(false);
  if (!item) return null;

  const dateStr = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long', year:'numeric' })
    : item.date || '';

  return (
    <div className="min-h-screen bg-navy">
      {/* Mesh BG */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-96 h-96 bg-teal/10 rounded-full blur-3xl top-0 right-1/4 animate-orb-float" />
        <div className="absolute w-80 h-80 bg-violet/10 rounded-full blur-3xl bottom-20 left-10 animate-orb-float" style={{animationDelay:'4s'}} />
      </div>

      {/* Back Bar */}
      <div className="sticky top-[72px] z-40 bg-navy/80 backdrop-blur-xl border-b border-white/5 px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/60 hover:text-teal transition-colors text-sm font-medium">
            ← Kembali
          </button>
          <span className="text-white/20">•</span>
          <span className="text-white/30 text-sm truncate">{label}</span>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {item.category && (
            <span className="text-teal bg-teal/15 border border-teal/25 text-xs font-heading font-bold
                             px-4 py-1.5 rounded-full">
              {item.category}
            </span>
          )}
          {dateStr && <span className="text-white/35 text-xs">{dateStr}</span>}
          {item.location && (
            <span className="text-white/35 text-xs flex items-center gap-1">
              <span className="text-amber">📍</span> {item.location}
            </span>
          )}
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity:0, y:20 }}
          animate={{ opacity:1, y:0 }}
          className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight mb-10"
        >
          {item.title}
        </motion.h1>

        {/* Hero Image */}
        {item.imageUrl && (
          <motion.div
            initial={{ opacity:0, scale:0.97 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ delay:0.1 }}
            onClick={() => setZoomed(true)}
            className="relative mb-10 rounded-2xl overflow-hidden border border-white/10
                       cursor-zoom-in group shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            <img
              src={item.imageUrl} alt={item.title} loading="lazy"
              className="w-full h-72 sm:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
              onError={e => { e.target.src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=70'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
            <div className="absolute inset-0 bg-teal/0 group-hover:bg-teal/5 transition-colors duration-300" />
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white/70
                            text-xs px-3 py-1.5 rounded-lg border border-white/10">
              🔍 Klik perbesar
            </div>
          </motion.div>
        )}

        {/* Extra Meta */}
        {(item.author || item.researcher || item.funding || item.credits) && (
          <div className="bg-white/4 border border-white/8 rounded-2xl p-5 mb-8
                          grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              item.author && { l:'Penulis', v:item.author },
              item.researcher && { l:'Peneliti', v:item.researcher },
              item.funding && { l:'Sumber Dana', v:item.funding },
              item.credits && { l:'Beban SKS', v:item.credits },
            ].filter(Boolean).map(d => (
              <div key={d.l}>
                <span className="text-white/30 text-xs block mb-1">{d.l}</span>
                <span className="text-white font-semibold text-sm">{d.v}</span>
              </div>
            ))}
          </div>
        )}

        {/* Body */}
        <div className="space-y-5">
          {(item.description || item.abstract || '').split('\n\n').filter(Boolean).map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className="text-white/65 leading-relaxed text-base"
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* Source */}
        {item.source && (
          <div className="mt-10 pt-6 border-t border-white/6">
            <p className="text-white/25 text-xs">
              Sumber:{' '}
              <a href={`https://${item.source}`} target="_blank" rel="noreferrer"
                className="text-teal hover:underline">
                {item.source}
              </a>
            </p>
          </div>
        )}

        {/* Back */}
        <div className="mt-10">
          <button onClick={() => navigate(-1)}
            className="border border-white/15 text-white/70 px-7 py-3 rounded-xl font-heading
                       font-semibold text-sm hover:border-teal/40 hover:text-teal hover:bg-teal/5
                       transition-all duration-200">
            ← Kembali ke Daftar
          </button>
        </div>
      </article>

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoomed && item.imageUrl && (
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out backdrop-blur-sm"
          >
            <motion.img
              initial={{ scale:0.85, opacity:0 }}
              animate={{ scale:1, opacity:1 }}
              exit={{ scale:0.85, opacity:0 }}
              src={item.imageUrl} alt=""
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            />
            <button onClick={() => setZoomed(false)}
              className="absolute top-5 right-5 text-white bg-white/10 border border-white/20
                         w-11 h-11 rounded-full flex items-center justify-center text-lg
                         hover:bg-white/20 transition-colors">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
