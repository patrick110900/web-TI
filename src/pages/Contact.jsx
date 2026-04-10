import { useState } from 'react';
import { motion } from 'framer-motion';
import { PRODI_INFO } from '../utils/realData';

const contacts = [
  { icon:'📍', l:'Alamat', v:'Kampus Poka, Jl. Ir. M. Putuhena, Poka – Ambon 97234' },
  { icon:'📧', l:'Email',  v:'info@fatek.unpatti.ac.id', href:'mailto:info@fatek.unpatti.ac.id' },
  { icon:'📞', l:'Telepon', v:'+62 911 322499', href:'tel:+6291132249' },
  { icon:'🌐', l:'Website', v:'industri.fatek.unpatti.ac.id', href:'https://industri.fatek.unpatti.ac.id' },
];

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); setForm({ name:'', email:'', message:'' }); }, 1200);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <div className="bg-navy min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-teal/10 rounded-full blur-[80px] -top-20 left-1/4 animate-orb-float" />
          <div className="absolute w-72 h-72 bg-lime/8 rounded-full blur-[70px] bottom-0 right-0 animate-orb-float" style={{animationDelay:'5s'}} />
        </div>
        <div className="relative z-10 text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-4">Hubungi Kami</span>
            <h1 className="font-heading text-5xl font-black text-white mb-3">Kontak</h1>
            <p className="text-white/40 max-w-lg mx-auto">Kami siap membantu pertanyaan Anda seputar Program Studi Teknik Industri UNPATTI</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-6">Informasi Kontak</span>
            <div className="space-y-3 mb-8">
              {contacts.map((c,i) => (
                <motion.div key={c.l}
                  initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*0.1}}
                  className="flex gap-4 bg-white/4 border border-white/8 rounded-2xl p-5
                             hover:border-teal/25 hover:bg-teal/5 transition-all group"
                >
                  <span className="text-2xl">{c.icon}</span>
                  <div>
                    <div className="text-white/30 text-xs mb-1">{c.l}</div>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith('http')?'_blank':undefined} rel="noreferrer"
                        className="text-white font-medium text-sm group-hover:text-teal transition-colors">
                        {c.v}
                      </a>
                    ) : (
                      <p className="text-white font-medium text-sm">{c.v}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Links */}
            <div className="bg-white/3 border border-white/8 rounded-2xl p-5">
              <div className="text-white/40 text-xs font-heading font-bold uppercase tracking-widest mb-4">Akses Cepat</div>
              <div className="flex flex-wrap gap-2">
                {[
                  {l:'Jurnal ARIKA', u:'https://industri.fatek.unpatti.ac.id'},
                  {l:'FATEK UNPATTI', u:'https://fatek.unpatti.ac.id'},
                  {l:'SSO FATEK', u:'https://sso.fatek.unpatti.ac.id'},
                  {l:'Software TI', u:'https://industri.fatek.unpatti.ac.id'},
                ].map(lnk => (
                  <a key={lnk.l} href={lnk.u} target="_blank" rel="noreferrer"
                    className="text-xs bg-white/5 border border-white/10 hover:border-teal/30
                               hover:bg-teal/8 hover:text-teal text-white/50 px-3 py-2 rounded-xl transition-all">
                    {lnk.l} ↗
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-5 rounded-2xl overflow-hidden border border-white/10">
              <div className="bg-ocean h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📍</div>
                  <p className="text-white/40 text-sm font-heading font-semibold">Kampus Poka, Ambon</p>
                  <a href="https://maps.google.com/?q=Universitas+Pattimura+Ambon" target="_blank" rel="noreferrer"
                    className="text-teal text-xs hover:underline mt-1 block">Buka di Google Maps ↗</a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <span className="text-teal text-xs font-heading font-bold uppercase tracking-widest block mb-6">Kirim Pesan</span>

            {sent ? (
              <motion.div
                initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}}
                className="bg-gradient-to-br from-teal/15 to-teal/5 border border-teal/25
                           rounded-2xl p-10 text-center"
              >
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-heading font-black text-teal text-xl mb-2">Pesan Terkirim!</h3>
                <p className="text-white/50 text-sm">Terima kasih! Kami akan segera merespons pesan Anda.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  {id:'name', label:'Nama Lengkap', type:'text', ph:'Nama lengkap Anda'},
                  {id:'email', label:'Email', type:'email', ph:'email@contoh.com'},
                ].map(f => (
                  <div key={f.id}>
                    <label className="block text-white/50 text-sm font-medium mb-2">{f.label}</label>
                    <input type={f.type} required placeholder={f.ph}
                      value={form[f.id]} onChange={e => setForm({...form,[f.id]:e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm
                                 text-white placeholder-white/25 focus:outline-none focus:border-teal/50
                                 focus:bg-teal/5 transition-all"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-white/50 text-sm font-medium mb-2">Pesan</label>
                  <textarea required rows={5} placeholder="Tulis pesan atau pertanyaan Anda..."
                    value={form.message} onChange={e => setForm({...form,message:e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm
                               text-white placeholder-white/25 focus:outline-none focus:border-teal/50
                               focus:bg-teal/5 transition-all resize-none"
                  />
                </div>
                <button type="submit" disabled={sending}
                  className="w-full bg-grad-teal text-navy font-heading font-black text-sm py-4 rounded-xl
                             shadow-glow-teal hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(0,198,190,0.45)]
                             transition-all disabled:opacity-60 disabled:cursor-not-allowed">
                  {sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                      Mengirim...
                    </span>
                  ) : 'Kirim Pesan ✉️'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
