import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PROGRAMS_DATA } from '../utils/realData';
import ContentCard from '../components/cards/ContentCard';
import { CardSkeleton } from '../components/ui/Skeleton';

export default function Programs() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t); }, []);

  return (
    <div className="bg-navy min-h-screen">
      <div className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-lime/8 rounded-full blur-[80px] -top-20 right-1/3 animate-orb-float" />
          <div className="absolute w-72 h-72 bg-violet/10 rounded-full blur-[70px] top-10 left-0 animate-orb-float" style={{animationDelay:'3s'}} />
        </div>
        <div className="relative z-10 text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
            <span className="text-lime text-xs font-heading font-bold uppercase tracking-widest block mb-4">Kurikulum</span>
            <h1 className="font-heading text-5xl font-black text-white mb-3">Program & Konsentrasi</h1>
            <p className="text-white/40 max-w-xl mx-auto leading-relaxed">
              Empat bidang konsentrasi relevan dengan kebutuhan industri dan pembangunan di kawasan Indonesia Timur
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20">
        {/* Info Bar */}
        <motion.div
          initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.2}}
          className="grid grid-cols-3 gap-4 mb-12 bg-gradient-to-r from-teal/8 via-cyan/5 to-lime/8
                     border border-teal/15 rounded-2xl p-6"
        >
          {[
            {v:'160 SKS', l:'Total Beban Studi'},
            {v:'4 Tahun', l:'Masa Studi'},
            {v:'S.T.', l:'Gelar Kelulusan'},
          ].map(d => (
            <div key={d.l} className="text-center">
              <div className="font-heading text-2xl font-black bg-grad-teal bg-clip-text text-transparent">{d.v}</div>
              <div className="text-white/40 text-xs mt-1">{d.l}</div>
            </div>
          ))}
        </motion.div>

        {loading ? (
          <div className="grid sm:grid-cols-2 gap-5">{[...Array(4)].map((_,i) => <CardSkeleton key={i} />)}</div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            {PROGRAMS_DATA.map((prog,i) => (
              <ContentCard key={prog.id} item={prog} basePath="programs" index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
