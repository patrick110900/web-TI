import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-deep border-t border-white/5 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-grad-teal flex items-center justify-center shadow-glow-teal">
                <span className="font-heading font-black text-navy text-sm">TI</span>
              </div>
              <div>
                <div className="font-heading font-bold text-white">SI-TI UNPATTI</div>
                <div className="text-teal/60 text-xs">Ocean-Tech · Since 1996</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-5">
              Program Studi Teknik Industri Universitas Pattimura Ambon — institusi negeri tertua Teknik Industri di Indonesia Timur.
            </p>
            <div className="flex gap-2">
              {['Website Resmi','FATEK','Jurnal ARIKA'].map(l => (
                <a key={l} href="https://industri.fatek.unpatti.ac.id" target="_blank" rel="noreferrer"
                  className="text-xs bg-white/5 border border-white/10 hover:border-teal/30 hover:bg-teal/10
                             hover:text-teal text-white/50 px-3 py-1.5 rounded-lg transition-all">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="text-teal text-xs font-heading font-bold uppercase tracking-widest mb-4">Navigasi</div>
            <div className="flex flex-col gap-2">
              {[
                {to:'/',l:'Beranda'},{to:'/about',l:'Tentang'},{to:'/programs',l:'Program'},
                {to:'/activities',l:'Aktivitas'},{to:'/articles',l:'Artikel'},
                {to:'/research',l:'Penelitian'},{to:'/contact',l:'Kontak'},
              ].map(i => (
                <Link key={i.to} to={i.to}
                  className="text-white/40 hover:text-teal text-sm transition-colors">
                  {i.l}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-teal text-xs font-heading font-bold uppercase tracking-widest mb-4">Kontak</div>
            <div className="flex flex-col gap-3 text-sm text-white/40">
              <div className="flex gap-2 items-start"><span className="text-teal flex-shrink-0 mt-0.5">📍</span><span>Kampus Poka, Jl. Ir. M. Putuhena, Poka – Ambon 97234</span></div>
              <div className="flex gap-2"><span className="text-teal">📧</span><a href="mailto:info@fatek.unpatti.ac.id" className="hover:text-teal transition-colors">info@fatek.unpatti.ac.id</a></div>
              <div className="flex gap-2"><span className="text-teal">📞</span><span>+62 911 322499</span></div>
              <div className="flex gap-2"><span className="text-teal">🌐</span><a href="https://industri.fatek.unpatti.ac.id" target="_blank" rel="noreferrer" className="hover:text-teal transition-colors">industri.fatek.unpatti.ac.id</a></div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-teal/30 to-transparent mb-6" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/25 text-xs">© 2024 Program Studi Teknik Industri UNPATTI. Hotumese: Berkembang dalam Tantangan.</p>
          <p className="text-white/20 text-xs">SK Dirjen Dikti No.390/DIKTI/KEP/1996</p>
        </div>
      </div>
    </footer>
  );
}
