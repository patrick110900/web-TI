import { motion } from 'framer-motion';
import { PRODI_INFO, VISI_MISI, LABORATORIUM } from '../utils/realData';

const labColors = ['teal','amber','lime','violet'];

export default function About() {
  return (
    <div className="bg-navy min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden pt-8 pb-20 px-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[600px] h-[600px] bg-teal/10 rounded-full blur-[100px] -top-40 left-1/4 animate-orb-float" />
          <div className="absolute w-[400px] h-[400px] bg-violet/12 rounded-full blur-[80px] top-20 right-0 animate-orb-float" style={{animationDelay:'4s'}} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-4">Tentang Kami</span>
            <h1 className="font-heading text-5xl sm:text-6xl font-black text-white mb-4">
              Program Studi<br/>
              <span className="bg-grad-teal bg-clip-text text-transparent">Teknik Industri</span>
            </h1>
            <p className="text-white/50 text-lg">Universitas Pattimura · Fakultas Teknik · Didirikan 23 Juli 1996</p>
          </motion.div>
        </div>
      </div>

      {/* Profile */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-3">Profil</span>
            <h2 className="font-heading text-3xl font-black text-white mb-5">Tentang Prodi</h2>
            <p className="text-white/55 leading-relaxed mb-4">{PRODI_INFO.description}</p>
            <p className="text-white/55 leading-relaxed">
              Sampai Tahun 2014, Program Studi Teknik Industri dilengkapi dengan 4 ruang kuliah, 1 ruang baca,
              fasilitas multi media, dan 4 laboratorium. Untuk mendukung publikasi hasil penelitian, pada tahun 2007
              diterbitkan Jurnal ARIKA dengan ISSN: 1978-1105.
            </p>
          </div>
          <div className="space-y-3">
            {[
              {l:'Nama Prodi', v:PRODI_INFO.name},
              {l:'Tanggal Berdiri', v:PRODI_INFO.founded},
              {l:'SK Dirjen Dikti', v:PRODI_INFO.sk},
              {l:'Jenjang', v:PRODI_INFO.degree},
              {l:'Masa Studi', v:PRODI_INFO.duration},
              {l:'Jumlah SKS', v:PRODI_INFO.credits},
              {l:'Akreditasi', v:PRODI_INFO.accreditation},
            ].map(d => (
              <div key={d.l} className="bg-white/4 border border-white/8 rounded-xl p-4
                                        hover:border-teal/20 transition-colors">
                <div className="text-white/30 text-xs mb-1">{d.l}</div>
                <div className="font-heading font-bold text-white text-sm">{d.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="border-t border-white/5 py-20 px-6" style={{background:'rgba(6,26,48,0.6)'}}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-3">Landasan Filosofi</span>
            <h2 className="font-heading text-4xl font-black text-white">Visi & Misi</h2>
          </div>

          {/* Visi */}
          <div className="relative overflow-hidden bg-gradient-to-br from-teal/15 via-teal/5 to-transparent
                          border border-teal/20 rounded-3xl p-10 mb-8 text-center">
            <div className="absolute top-0 right-0 w-80 h-80 bg-teal/8 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-cyan/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="text-teal text-xs font-heading font-bold uppercase tracking-[4px] mb-4">VISI</div>
              <p className="text-white text-xl sm:text-2xl font-heading font-semibold leading-relaxed italic max-w-3xl mx-auto">
                "{VISI_MISI.visi}"
              </p>
            </div>
          </div>

          {/* Misi */}
          <h3 className="font-heading text-2xl font-bold text-white mb-5">MISI</h3>
          <div className="space-y-3 mb-12">
            {VISI_MISI.misi.map((m,i) => (
              <motion.div key={i}
                initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}}
                viewport={{once:true}} transition={{delay:i*0.08}}
                className="flex gap-4 bg-white/3 border border-white/6 rounded-2xl p-5
                           hover:border-white/12 hover:bg-white/5 transition-all">
                <div className="w-8 h-8 bg-teal/20 border border-teal/30 text-teal rounded-xl
                                flex items-center justify-center font-heading font-black text-sm flex-shrink-0">
                  {i+1}
                </div>
                <p className="text-white/60 leading-relaxed text-sm">{m}</p>
              </motion.div>
            ))}
          </div>

          {/* Tujuan */}
          <h3 className="font-heading text-2xl font-bold text-white mb-5">TUJUAN</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {VISI_MISI.tujuan.map((t,i) => (
              <div key={i} className="bg-white/3 border border-white/6 rounded-2xl p-5 flex gap-3
                                      hover:border-amber/20 hover:bg-amber/5 transition-all group">
                <span className="text-amber text-xl flex-shrink-0">🎯</span>
                <p className="text-white/55 text-sm leading-relaxed">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Labs */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-lime text-xs font-heading font-bold uppercase tracking-widest block mb-3">Fasilitas</span>
          <h2 className="font-heading text-4xl font-black text-white mb-3">Laboratorium</h2>
          <p className="text-white/40 max-w-lg mx-auto text-sm">Empat laboratorium modern mendukung kegiatan praktikum dan penelitian mahasiswa</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LABORATORIUM.map((lab,i) => (
            <motion.div key={lab.id}
              initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.1}}
              className="bg-white/4 border border-white/8 rounded-2xl p-6 text-center
                         hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)] transition-all group">
              <div className="text-5xl mb-4">{lab.icon}</div>
              <h3 className="font-heading font-bold text-white text-sm mb-3 leading-snug
                             group-hover:text-teal transition-colors">{lab.name}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{lab.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* History */}
      <section className="py-20 px-6 border-t border-white/5" style={{background:'rgba(6,26,48,0.7)'}}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-violet-400 text-xs font-heading font-bold uppercase tracking-widest block mb-3">Timeline</span>
            <h2 className="font-heading text-3xl font-black text-white">Sejarah Singkat</h2>
          </div>
          <div className="space-y-4">
            {[
              {y:'1996', t:'Pendirian', d:'Program Studi Teknik Industri UNPATTI berdiri pada 23 Juli 1996 berdasarkan SK Dirjen Dikti No.390/DIKTI/KEP/1996. Merupakan institusi negeri tertua Teknik Industri di Indonesia Timur.'},
              {y:'2002', t:'Lulusan Pertama', d:'Program Studi menghasilkan lulusan pertama sebanyak 5 orang wisudawan pada periode wisuda April 2002.'},
              {y:'2007', t:'Jurnal ARIKA', d:'Diterbitkan Jurnal ARIKA dengan ISSN: 1978-1105 sebagai media publikasi ilmiah hasil penelitian dosen Program Studi.'},
              {y:'2014', t:'400+ Sarjana', d:'Jumlah lulusan Teknik Industri UNPATTI telah mencapai lebih dari 400 sarjana yang tersebar di seluruh nusantara.'},
            ].map((h,i) => (
              <motion.div key={h.y}
                initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}}
                viewport={{once:true}} transition={{delay:i*0.1}}
                className="flex gap-5 items-start">
                <div className="flex-shrink-0 w-16 text-center">
                  <div className="font-heading font-black text-teal text-sm">{h.y}</div>
                  <div className="w-px h-full bg-teal/20 mx-auto mt-2" />
                </div>
                <div className="flex-1 bg-white/3 border border-white/6 rounded-2xl p-5 mb-0">
                  <div className="font-heading font-bold text-white mb-2">{h.t}</div>
                  <p className="text-white/50 text-sm leading-relaxed">{h.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
