import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const catColors = {
  Penelitian:              'bg-teal/15 border-teal/25 text-teal',
  Akademik:                'bg-lime/15 border-lime/25 text-lime',
  Kerjasama:               'bg-violet/20 border-violet/30 text-violet-300',
  'Pengabdian Masyarakat': 'bg-amber/15 border-amber/25 text-amber',
  'Prestasi Mahasiswa':    'bg-lime/15 border-lime/25 text-lime',
  'Kegiatan Akademik':     'bg-cyan/15 border-cyan/25 text-cyan',
  'Kerjasama Internasional':'bg-coral/15 border-coral/25 text-coral',
  Konsentrasi:             'bg-violet/20 border-violet/30 text-violet-300',
};

export default function ContentCard({ item, basePath, index = 0 }) {
  const navigate = useNavigate();
  const colorClass = catColors[item.category] || 'bg-white/10 border-white/15 text-white/60';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22,1,0.36,1] }}
      onClick={() => navigate(`/${basePath}/${item.id}`)}
      className="group relative bg-gradient-to-br from-white/6 to-white/2
                 border border-white/8 rounded-2xl overflow-hidden cursor-pointer
                 transition-all duration-400 hover:-translate-y-2 hover:scale-[1.02]
                 hover:border-teal/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_40px_rgba(0,198,190,0.12)]"
    >
      {/* Hover glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal/6 to-transparent
                      opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-0" />

      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-ocean">
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=70'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
        {item.category && (
          <span className={`absolute top-3 left-3 text-xs font-heading font-bold px-3 py-1
                           rounded-full border ${colorClass}`}>
            {item.category}
          </span>
        )}
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-5">
        <h3 className="font-heading font-bold text-white text-sm leading-snug mb-2 line-clamp-2
                       group-hover:text-teal transition-colors duration-200">
          {item.title}
        </h3>
        <p className="text-white/45 text-xs leading-relaxed line-clamp-3 mb-4">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-white/30 text-xs">
            {item.createdAt
              ? new Date(item.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
              : item.date || ''}
          </span>
          <span className="text-teal text-xs font-heading font-bold flex items-center gap-1
                           group-hover:gap-2 transition-all">
            Baca <span className="text-base">→</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
