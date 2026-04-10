import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = [
  { k:['berdiri','didirikan','kapan','tahun'], a:'Prodi TI UNPATTI didirikan 23 Juli 1996 berdasarkan SK Dirjen Dikti No.390/DIKTI/KEP/1996. Merupakan prodi TI negeri tertua di Indonesia Timur! 🎉' },
  { k:['sks','kredit','berapa'], a:'Mahasiswa harus menempuh 160 SKS dalam 4 tahun (8 semester) untuk meraih gelar Sarjana Teknik (S.T.).' },
  { k:['lab','laboratorium'], a:'Ada 4 lab: (1) Komputasi & OR, (2) Sistem Produksi, (3) Ergonomi & Perancangan Kerja, (4) Studio Manajemen. 🔬' },
  { k:['kontak','hubungi','email','telepon'], a:'📧 info@fatek.unpatti.ac.id | 📞 +62 911 322499 | 📍 Kampus Poka, Ambon 97234' },
  { k:['jurnal','arika','publikasi'], a:'Jurnal ARIKA (ISSN: 1978-1105) terbit sejak 2007, plus Jurnal i-Tabaos sebagai media publikasi penelitian dosen & mahasiswa. 📖' },
  { k:['lulusan','alumni'], a:'Lebih dari 400 sarjana telah lulus dan tersebar di seluruh nusantara sebagai PNS, Konsultan, Karyawan, dan Wirausahawan. 👨‍💼' },
  { k:['akreditasi'], a:'Program Studi Teknik Industri UNPATTI memiliki Akreditasi B. ✅' },
  { k:['visi'], a:'"Menjadi program studi teknik industri yang menghasilkan SDM berkualitas, berkarakter dan berorientasi kelautan-kepulauan tahun 2024." 🌊' },
];

const quickQ = ['Kapan didirikan?','Berapa SKS?','Ada lab apa?','Cara kontak?'];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from:'bot', text:'Halo! Saya asisten virtual SI-TI UNPATTI 🤖 Ada yang bisa saya bantu?' }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [msgs]);

  const respond = (text) => {
    const q = text.toLowerCase();
    const match = FAQ.find(f => f.k.some(k => q.includes(k)));
    return match ? match.a : 'Untuk info lebih lengkap, kunjungi industri.fatek.unpatti.ac.id atau hubungi kami di info@fatek.unpatti.ac.id 😊';
  };

  const send = (text) => {
    const q = (text || input).trim();
    if (!q) return;
    setMsgs(m => [...m, { from:'user', text:q }]);
    setInput('');
    setTimeout(() => setMsgs(m => [...m, { from:'bot', text:respond(q) }]), 600);
  };

  return (
    <>
      {/* Toggle */}
      <motion.button
        whileHover={{ scale:1.1 }} whileTap={{ scale:0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center
                   bg-grad-teal text-navy text-2xl shadow-glow-teal animate-pulse-glow border-2 border-teal/30"
      >
        {open ? '✕' : '💬'}
      </motion.button>

      {/* Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0, y:20, scale:0.92 }}
            animate={{ opacity:1, y:0, scale:1 }}
            exit={{ opacity:0, y:20, scale:0.92 }}
            transition={{ duration:0.22 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden
                       border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            style={{ background:'rgba(6,26,48,0.97)', backdropFilter:'blur(24px)' }}
          >
            {/* Header */}
            <div className="bg-grad-teal px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-navy/30 rounded-full flex items-center justify-center text-sm">🤖</div>
              <div>
                <div className="font-heading font-bold text-navy text-sm">Asisten TI UNPATTI</div>
                <div className="text-navy/60 text-xs">Online · Siap membantu</div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-60 overflow-y-auto p-4 flex flex-col gap-3"
                 style={{ background:'rgba(2,11,24,0.6)' }}>
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from==='user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[82%] px-3 py-2 rounded-xl text-sm leading-relaxed
                    ${m.from==='user'
                      ? 'bg-teal/20 text-teal border border-teal/25 rounded-br-sm'
                      : 'bg-white/6 text-white/80 border border-white/8 rounded-bl-sm'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Quick */}
            <div className="px-3 py-2 border-t border-white/6 flex gap-2 overflow-x-auto"
                 style={{ background:'rgba(2,11,24,0.8)' }}>
              {quickQ.map(q => (
                <button key={q} onClick={() => send(q)}
                  className="text-xs whitespace-nowrap bg-white/5 border border-white/10
                             hover:bg-teal/15 hover:border-teal/25 hover:text-teal text-white/50
                             px-3 py-1.5 rounded-full transition-all flex-shrink-0">
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/6 flex gap-2"
                 style={{ background:'rgba(2,11,24,0.9)' }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key==='Enter' && send()}
                placeholder="Ketik pertanyaan..."
                className="flex-1 text-sm bg-white/5 border border-white/10 rounded-xl px-3 py-2
                           text-white placeholder-white/30 focus:outline-none focus:border-teal/40 transition-colors"
              />
              <button onClick={() => send()}
                className="bg-grad-teal text-navy w-9 h-9 rounded-xl flex items-center justify-center
                           font-bold text-base hover:scale-105 transition-transform flex-shrink-0">
                ➤
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
