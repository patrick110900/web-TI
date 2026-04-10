import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RESEARCH_DATA } from '../utils/realData';

export default function Research() {
  return (
    <div className="bg-navy min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-violet/12 rounded-full blur-[80px] -top-20 right-1/4 animate-orb-float" />
          <div className="absolute w-72 h-72 bg-teal/8 rounded-full blur-[70px] bottom-0 left-0 animate-orb-float" style={{animationDelay:'4s'}} />
        </div>
        <div className="relative z-10 text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
            <span className="text-violet-400 text-xs font-heading font-bold uppercase tracking-widest block mb-4">Riset</span>
            <h1 className="font-heading text-5xl font-black text-white mb-3">Penelitian & Publikasi</h1>
            <p className="text-white/40 max-w-lg mx-auto">Karya penelitian dosen Program Studi Teknik Industri UNPATTI</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        {/* Journals */}
        <div className="grid sm:grid-cols-2 gap-5 mb-16">
          {[
            {
              name:'Jurnal ARIKA',
              issn:'ISSN: 1978-1105 · Terbit sejak 2007',
              desc:'Jurnal ilmiah Program Studi Teknik Industri UNPATTI. Memuat artikel hasil penelitian di bidang teknik industri, manajemen industri, sistem produksi, ergonomi, dan riset operasi.',
              icon:'📖',
              from:'from-teal/20', border:'border-teal/25', accent:'text-teal',
            },
            {
              name:'Jurnal i-Tabaos',
              issn:'Jurnal Ilmiah UNPATTI',
              desc:'Media publikasi ilmiah tambahan yang menampung karya penelitian dosen dan mahasiswa dalam bidang keteknikan dan sains terapan dengan standar kualitas ilmiah yang tinggi.',
              icon:'📝',
              from:'from-cyan/15', border:'border-cyan/20', accent:'text-cyan',
            },
          ].map((j,i) => (
            <motion.div key={j.name}
              initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}}
              className={`relative overflow-hidden bg-gradient-to-br ${j.from} to-transparent border ${j.border} rounded-2xl p-7`}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/3 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="text-4xl mb-4">{j.icon}</div>
                <h3 className={`font-heading text-xl font-black ${j.accent} mb-1`}>{j.name}</h3>
                <div className="text-white/35 text-xs mb-3">{j.issn}</div>
                <p className="text-white/55 text-sm leading-relaxed mb-5">{j.desc}</p>
                <a href="https://industri.fatek.unpatti.ac.id" target="_blank" rel="noreferrer"
                  className={`inline-flex items-center gap-2 bg-white/8 border ${j.border}
                             hover:bg-white/15 ${j.accent} text-sm font-heading font-bold
                             px-5 py-2.5 rounded-full transition-all`}>
                  Kunjungi →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research List */}
        <div className="mb-4 flex items-center gap-3">
          <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest">Penelitian PNBP 2022</span>
          <div className="flex-1 h-px bg-teal/15" />
        </div>
        <h2 className="font-heading text-3xl font-black text-white mb-8">7 Judul Penelitian Terdanai</h2>

        <div className="space-y-4 mb-16">
          {RESEARCH_DATA.map((r,i) => (
            <motion.div key={r.id}
              initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.07}}
              className="bg-white/3 border border-white/7 rounded-2xl p-6
                         hover:border-teal/20 hover:bg-white/5 transition-all group"
            >
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 bg-teal/15 border border-teal/25 text-teal rounded-xl
                                flex items-center justify-center font-heading font-black text-sm flex-shrink-0">
                  {i+1}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-bold text-white text-sm leading-snug mb-2
                                 group-hover:text-teal transition-colors">{r.title}</h3>
                  <p className="text-white/45 text-xs leading-relaxed mb-3">{r.abstract}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-white/30">
                    <span>👤 {r.researcher}</span>
                    <span>📅 {r.year}</span>
                    <span>💰 {r.funding}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* PkM */}
        <div className="relative overflow-hidden bg-gradient-to-br from-amber/10 via-amber/5 to-transparent
                        border border-amber/20 rounded-3xl p-8">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber/8 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="font-heading text-2xl font-black text-white mb-4">
              🤝 Pengabdian kepada Masyarakat (PkM)
            </h2>
            <p className="text-white/55 leading-relaxed mb-4">
              Program Studi Teknik Industri UNPATTI aktif melaksanakan kegiatan Pengabdian kepada Masyarakat
              sebagai implementasi Tridharma Perguruan Tinggi. Fokus pada pemberdayaan masyarakat di Provinsi Maluku,
              khususnya pengembangan industri kecil dan menengah, peningkatan kapasitas SDM, dan penerapan teknologi tepat guna.
            </p>
            <p className="text-white/55 leading-relaxed mb-6">
              Salah satu kegiatan PkM yang telah dilaksanakan adalah pendampingan Kelompok Penyulingan Minyak Atsiri
              "Bunga Tani" di Dusun Kranjang, Desa Wayame, Kota Ambon pada Oktober 2022.
            </p>
            <Link to="/activities"
              className="inline-flex items-center gap-2 bg-grad-amber text-navy font-heading font-bold
                         text-sm px-7 py-3.5 rounded-full shadow-glow-amber hover:scale-105 transition-all">
              Lihat Semua Aktivitas →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
