import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PRODI_INFO, VISI_MISI, STATS, ARTICLES_DATA, ACTIVITIES_DATA } from '../utils/realData';
import ContentCard from '../components/cards/ContentCard';

const stats = [
  { val:'250+', lbl:'Mahasiswa Aktif', icon:'🎓', color:'teal' },
  { val:'400+', lbl:'Lulusan', icon:'👨‍💼', color:'lime' },
  { val:'15+',  lbl:'Dosen Pengajar', icon:'📚', color:'amber' },
  { val:'4',    lbl:'Laboratorium', icon:'🔬', color:'teal' },
];

const fadeStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeItem = {
  hidden: { opacity:0, y:24 },
  show:   { opacity:1, y:0, transition:{ duration:0.6, ease:[0.22,1,0.36,1] } },
};

export default function Home() {
  const particlesRef = useRef(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    const particles = [];
    for (let i = 0; i < 24; i++) {
      const el = document.createElement('div');
      const size = Math.random() * 4 + 1;
      el.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;
        background:${['#00C6BE','#00E5FF','#C6F135','#FFB800'][Math.floor(Math.random()*4)]};
        border-radius:50%;opacity:${Math.random()*0.4+0.1};
        left:${Math.random()*100}%;top:${Math.random()*100}%;
        animation:float ${4+Math.random()*6}s ease-in-out infinite;
        animation-delay:${Math.random()*6}s;pointer-events:none;
      `;
      container.appendChild(el);
      particles.push(el);
    }
    return () => particles.forEach(p => p.remove());
  }, []);

  return (
    <div className="bg-navy">
      {/* ====== HERO ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[700px] h-[700px] bg-teal/12 rounded-full blur-[100px] -top-40 -left-40 animate-orb-float" />
          <div className="absolute w-[600px] h-[600px] bg-violet/15 rounded-full blur-[90px] top-1/3 -right-40 animate-orb-float" style={{animationDelay:'3s'}} />
          <div className="absolute w-[500px] h-[500px] bg-cyan/8 rounded-full blur-[80px] bottom-0 left-1/3 animate-orb-float" style={{animationDelay:'6s'}} />
          <div className="absolute w-[300px] h-[300px] bg-lime/8 rounded-full blur-[60px] bottom-20 right-1/4 animate-orb-float" style={{animationDelay:'9s'}} />
        </div>

        {/* Grid lines */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:'linear-gradient(rgba(0,198,190,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,198,190,0.05) 1px,transparent 1px)',
            backgroundSize:'60px 60px'
          }} />

        {/* Particles */}
        <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left */}
          <motion.div variants={fadeStagger} initial="hidden" animate="show">
            <motion.div variants={fadeItem} className="inline-flex items-center gap-2 mb-6
              bg-teal/10 border border-teal/25 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-teal rounded-full animate-pulse" />
              <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest">
                Program Studi TI · Didirikan 1996
              </span>
            </motion.div>

            <motion.h1 variants={fadeItem}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6">
              <span className="text-white">Selamat</span><br />
              <span className="text-white">Datang di </span>
              <span className="bg-grad-teal bg-clip-text text-transparent">SI-TI</span>
              <br />
              <span className="bg-grad-amber bg-clip-text text-transparent">UNPATTI</span>
            </motion.h1>

            <motion.p variants={fadeItem} className="text-white/55 text-lg leading-relaxed mb-8 max-w-lg">
              Sistem Informasi Program Studi Teknik Industri Universitas Pattimura Ambon.
              Institusi negeri tertua Teknik Industri di Indonesia Timur.
              <em className="text-teal"> Hotumese: Berkembang dalam Tantangan.</em>
            </motion.p>

            <motion.div variants={fadeItem} className="flex flex-wrap gap-4 mb-10">
              <Link to="/programs"
                className="inline-flex items-center gap-2 bg-grad-teal text-navy font-heading font-bold
                           text-sm px-7 py-4 rounded-full shadow-glow-teal hover:scale-105
                           hover:shadow-[0_0_60px_rgba(0,198,190,0.5)] transition-all duration-200">
                Lihat Program <span className="text-lg">→</span>
              </Link>
              <Link to="/about"
                className="inline-flex items-center gap-2 border border-white/20 text-white
                           font-heading font-semibold text-sm px-7 py-4 rounded-full
                           hover:bg-white/6 hover:border-white/35 transition-all duration-200">
                Tentang Kami
              </Link>
            </motion.div>

            <motion.div variants={fadeItem} className="flex flex-wrap gap-5">
              {['Akreditasi B','S1 · 160 SKS','4 Laboratorium','Ambon, Maluku'].map(t => (
                <div key={t} className="flex items-center gap-2 text-white/45 text-sm">
                  <span className="text-teal font-bold">✓</span> {t}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Floating Card */}
          <motion.div
            initial={{ opacity:0, x:40 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:0.8, delay:0.3, ease:[0.22,1,0.36,1] }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-7
                              shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
                <div className="text-teal text-xs font-heading font-bold uppercase tracking-widest mb-3">VISI PRODI</div>
                <p className="text-white/75 text-sm leading-relaxed italic mb-6 border-l-2 border-teal/40 pl-4">
                  "{VISI_MISI.visi}"
                </p>
                <div className="border-t border-white/8 pt-5">
                  <div className="text-white/40 text-xs font-heading font-bold uppercase tracking-widest mb-3">AKSES CEPAT</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { to:'/articles', label:'📰 Artikel', sub:'Berita & Info' },
                      { to:'/activities', label:'🎯 Aktivitas', sub:'Kegiatan' },
                      { to:'/research', label:'🔬 Penelitian', sub:'Karya Ilmiah' },
                      { to:'/contact', label:'📞 Kontak', sub:'Hubungi Kami' },
                    ].map(item => (
                      <Link key={item.to} to={item.to}
                        className="bg-white/5 hover:bg-teal/10 border border-white/6
                                   hover:border-teal/25 rounded-xl p-3 transition-all group">
                        <div className="text-white text-xs font-heading font-semibold group-hover:text-teal transition-colors">
                          {item.label}
                        </div>
                        <div className="text-white/35 text-xs">{item.sub}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating chips */}
              <div className="absolute -top-4 -right-4 bg-grad-lime text-navy text-xs font-heading
                              font-black px-4 py-2 rounded-full shadow-glow-teal animate-float">
                ✦ Since 1996
              </div>
              <div className="absolute -bottom-4 -left-4 bg-grad-amber text-navy text-xs font-heading
                              font-black px-4 py-2 rounded-full shadow-glow-amber animate-float"
                   style={{animationDelay:'1.5s'}}>
                400+ Lulusan
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y:[0,8,0] }} transition={{ repeat:Infinity, duration:2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/20 text-2xl"
        >↓</motion.div>
      </section>

      {/* ====== STATS ====== */}
      <section className="border-y border-white/5 py-16" style={{background:'rgba(6,26,48,0.6)'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s,i) => (
              <motion.div key={s.lbl}
                initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
                viewport={{once:true}} transition={{delay:i*0.1}}
                className="text-center p-6 bg-white/3 border border-white/6 rounded-2xl
                           hover:border-teal/25 hover:bg-teal/5 transition-all duration-300 group">
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="font-heading text-3xl font-black mb-1
                                bg-grad-teal bg-clip-text text-transparent">{s.val}</div>
                <div className="text-white/40 text-xs">{s.lbl}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== ABOUT STRIP ====== */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-3">Tentang Kami</span>
            <h2 className="font-heading text-4xl font-black text-white leading-tight mb-6">
              Program Studi<br />
              <span className="bg-grad-teal bg-clip-text text-transparent">Teknik Industri</span>
              <br />UNPATTI
            </h2>
            <p className="text-white/50 leading-relaxed mb-6">{PRODI_INFO.description}</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                {l:'Tahun Berdiri',v:'1996'},
                {l:'SK Dikti',v:'No.390/DIKTI'},
                {l:'Jenjang',v:'Sarjana (S1)'},
                {l:'Akreditasi',v:'B'},
              ].map(d => (
                <div key={d.l} className="bg-white/4 border border-white/8 rounded-xl p-4">
                  <div className="text-white/30 text-xs mb-1">{d.l}</div>
                  <div className="font-heading font-bold text-teal text-sm">{d.v}</div>
                </div>
              ))}
            </div>
            <Link to="/about"
              className="inline-flex items-center gap-2 bg-white/6 border border-white/12
                         hover:border-teal/35 hover:bg-teal/8 text-white font-heading font-bold
                         text-sm px-6 py-3 rounded-xl transition-all">
              Selengkapnya →
            </Link>
          </motion.div>

          <motion.div initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}
            className="space-y-4">
            <div className="bg-gradient-to-br from-teal/15 to-cyan/5 border border-teal/20
                            rounded-2xl p-7 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal/8 rounded-full blur-3xl" />
              <div className="text-teal text-xs font-heading font-bold uppercase tracking-widest mb-3">VISI</div>
              <p className="text-white/80 text-sm leading-relaxed italic">"{VISI_MISI.visi}"</p>
            </div>
            {VISI_MISI.misi.slice(0,3).map((m,i) => (
              <div key={i} className="bg-white/3 border border-white/6 rounded-xl p-4 flex gap-3
                                      hover:border-white/12 transition-colors">
                <span className="w-6 h-6 bg-teal/20 border border-teal/30 text-teal rounded-lg
                                 flex items-center justify-center text-xs font-heading font-bold flex-shrink-0">{i+1}</span>
                <p className="text-white/50 text-xs leading-relaxed">{m}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ====== ARTICLES ====== */}
      <section className="border-t border-white/5 py-24" style={{background:'rgba(6,26,48,0.5)'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-2">Terbaru</span>
              <h2 className="font-heading text-3xl font-black text-white">Artikel & Berita</h2>
            </div>
            <Link to="/articles" className="text-teal text-sm font-heading font-bold
              hover:text-cyan transition-colors flex items-center gap-1">
              Lihat Semua <span>→</span>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ARTICLES_DATA.slice(0,3).map((art,i) => (
              <ContentCard key={art.id} item={art} basePath="articles" index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ====== ACTIVITIES ====== */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-amber text-xs font-heading font-bold uppercase tracking-widest block mb-2">Kegiatan</span>
            <h2 className="font-heading text-3xl font-black text-white">Aktivitas Terkini</h2>
          </div>
          <Link to="/activities" className="text-amber text-sm font-heading font-bold
            hover:text-yellow-300 transition-colors flex items-center gap-1">
            Lihat Semua <span>→</span>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACTIVITIES_DATA.map((act,i) => (
            <ContentCard key={act.id} item={act} basePath="activities" index={i} />
          ))}
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="relative overflow-hidden py-28 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-teal/15 via-navy to-violet/15" />
        <div className="absolute inset-0" style={{
          backgroundImage:'linear-gradient(rgba(0,198,190,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,198,190,0.05) 1px,transparent 1px)',
          backgroundSize:'40px 40px'
        }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-4">Bergabung Bersama Kami</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-white mb-4">
              Kampus Orang<br />
              <span className="bg-grad-teal bg-clip-text text-transparent">Basudara</span>
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Program Studi Teknik Industri UNPATTI menyiapkan Anda menjadi insinyur industri yang kompeten,
              berkarakter, dan siap berkontribusi bagi pembangunan Indonesia Timur.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact"
                className="bg-grad-teal text-navy font-heading font-bold px-8 py-4 rounded-full
                           shadow-glow-teal hover:scale-105 hover:shadow-[0_0_60px_rgba(0,198,190,0.5)] transition-all">
                Hubungi Kami
              </Link>
              <a href="https://industri.fatek.unpatti.ac.id" target="_blank" rel="noreferrer"
                className="border border-white/20 text-white font-heading font-semibold px-8 py-4 rounded-full
                           hover:bg-white/6 transition-all">
                Website Resmi ↗
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
