import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { logoutUser } from '../services/authService';
import { getCollection, createDoc, updateDocById, deleteDocById } from '../services/firestoreService';
import { ARTICLES_DATA, ACTIVITIES_DATA, PROGRAMS_DATA } from '../utils/realData';

const TABS = {
  articles:   { label:'Artikel',   icon:'📰', color:'teal',   data:ARTICLES_DATA },
  activities: { label:'Aktivitas', icon:'🎯', color:'amber',  data:ACTIVITIES_DATA },
  programs:   { label:'Program',   icon:'📚', color:'lime',   data:PROGRAMS_DATA },
};
const EMPTY = { title:'', description:'', imageUrl:'', category:'' };

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState('articles');
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [stats, setStats] = useState({ articles:4, activities:4, programs:4 });
  const [notice, setNotice] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  if (authLoading) return (
    <div className="min-h-screen bg-navy flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-teal/30 border-t-teal rounded-full animate-spin" />
    </div>
  );
  if (!user) return <Navigate to="/login" />;

  useEffect(() => { loadItems(); }, [tab]);

  const loadItems = async () => {
    setBusy(true);
    try {
      const fetched = await getCollection(tab);
      setItems(fetched.length > 0 ? fetched : TABS[tab].data.map(d => ({...d, local:true})));
    } catch {
      setItems(TABS[tab].data.map(d => ({...d, local:true})));
    } finally { setBusy(false); }
  };

  const toast = (msg, type='success') => {
    setNotice({msg, type});
    setTimeout(() => setNotice(null), 3500);
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.description.trim()) { toast('Judul dan deskripsi wajib diisi!','error'); return; }
    setBusy(true);
    try {
      if (editId) { await updateDocById(tab, editId, form); toast('✅ Berhasil diperbarui!'); }
      else        { await createDoc(tab, form); toast('✅ Berhasil ditambahkan!'); }
      setShowForm(false); setForm(EMPTY); setEditId(null); loadItems();
    } catch { toast('❌ Gagal. Cek konfigurasi Firebase.','error'); }
    finally { setBusy(false); }
  };

  const handleEdit = (item) => {
    setForm({ title:item.title||'', description:item.description||'', imageUrl:item.imageUrl||'', category:item.category||'' });
    setEditId(item.id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteDocById(tab, id);
      setItems(prev => prev.filter(i => i.id !== id));
      toast('🗑️ Berhasil dihapus!');
    } catch { toast('Data lokal tidak bisa dihapus dari Firestore.','error'); }
    setDeleteId(null);
  };

  const accentClass = {
    teal:  'bg-teal/15 border-teal/25 text-teal',
    amber: 'bg-amber/15 border-amber/25 text-amber',
    lime:  'bg-lime/15 border-lime/25 text-lime',
  };

  return (
    <div className="min-h-screen bg-navy flex">
      {/* ===== SIDEBAR ===== */}
      <aside className="w-60 flex-shrink-0 bg-deep border-r border-white/6 flex flex-col fixed left-0 top-0 h-screen z-40">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-grad-teal rounded-xl flex items-center justify-center shadow-glow-teal">
              <span className="font-heading font-black text-navy text-xs">TI</span>
            </div>
            <div>
              <div className="font-heading font-bold text-white text-sm">SI-TI Admin</div>
              <div className="text-teal/50 text-xs">Dashboard</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          <div className="text-white/25 text-[10px] font-heading font-bold uppercase tracking-widest px-3 mb-2">Konten</div>
          {Object.entries(TABS).map(([key, val]) => (
            <button key={key} onClick={() => { setTab(key); setShowForm(false); setEditId(null); setForm(EMPTY); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                          transition-all text-left
                          ${tab===key
                            ? `bg-${val.color}/15 border border-${val.color}/25 text-${val.color}`
                            : 'text-white/45 hover:text-white hover:bg-white/5'}`}
            >
              <span className="text-base">{val.icon}</span> {val.label}
            </button>
          ))}

          <div className="border-t border-white/6 mt-3 pt-3">
            <div className="text-white/25 text-[10px] font-heading font-bold uppercase tracking-widest px-3 mb-2">Lainnya</div>
            <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm
                                    text-white/45 hover:text-white hover:bg-white/5 transition-all">
              <span>🏠</span> Ke Beranda
            </Link>
          </div>
        </nav>

        {/* User */}
        <div className="p-4 border-t border-white/6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-grad-teal rounded-xl flex items-center justify-center text-navy font-bold text-xs flex-shrink-0">A</div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-xs font-medium truncate">{user.email}</div>
              <div className="text-white/30 text-[10px]">Administrator</div>
            </div>
          </div>
          <button onClick={logoutUser}
            className="w-full text-coral/70 hover:text-coral text-xs font-medium py-2 rounded-xl
                       hover:bg-coral/8 transition-all text-left px-3">
            Keluar ↗
          </button>
        </div>
      </aside>

      {/* ===== MAIN ===== */}
      <div className="flex-1 ml-60 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-deep/80 backdrop-blur-xl border-b border-white/6 px-8 py-4
                           flex items-center justify-between sticky top-0 z-30">
          <div>
            <div className="font-heading text-xl font-black text-white">
              {TABS[tab].icon} Manajemen {TABS[tab].label}
            </div>
            <div className="text-white/30 text-xs">SI-TI UNPATTI Admin</div>
          </div>
          <button onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY); }}
            className={`flex items-center gap-2 text-sm font-heading font-bold px-5 py-2.5 rounded-xl transition-all
                        ${tab==='articles'  ? 'bg-grad-teal text-navy shadow-glow-teal hover:scale-105' :
                          tab==='activities' ? 'bg-grad-amber text-navy shadow-glow-amber hover:scale-105' :
                                              'bg-grad-lime text-navy hover:scale-105'}`}>
            + Tambah {TABS[tab].label}
          </button>
        </header>

        <div className="flex-1 p-8 bg-navy overflow-y-auto">
          {/* Toast */}
          <AnimatePresence>
            {notice && (
              <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0}}
                className={`mb-5 px-5 py-3 rounded-xl text-sm font-medium border
                  ${notice.type==='error'
                    ? 'bg-coral/10 border-coral/25 text-coral'
                    : 'bg-teal/10 border-teal/25 text-teal'}`}>
                {notice.msg}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              {k:'articles', icon:'📰', l:'Artikel',   c:'teal'},
              {k:'activities',icon:'🎯', l:'Aktivitas', c:'amber'},
              {k:'programs',  icon:'📚', l:'Program',   c:'lime'},
            ].map(s => (
              <div key={s.k} className={`flex items-center gap-4 bg-white/3 border rounded-2xl p-5
                                         ${s.k===tab ? 'border-'+s.c+'/25' : 'border-white/6'}`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0
                                 bg-${s.c}/12 border border-${s.c}/20`}>{s.icon}</div>
                <div>
                  <div className="font-heading text-2xl font-black text-white">{TABS[s.k].data.length}</div>
                  <div className="text-white/35 text-xs">Total {s.l}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <AnimatePresence>
            {showForm && (
              <motion.div initial={{opacity:0,y:-15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}}
                className="bg-white/4 border border-white/10 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-heading font-bold text-white">
                    {editId ? '✏️ Edit' : '➕ Tambah'} {TABS[tab].label}
                  </h3>
                  <button onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY); }}
                    className="text-white/30 hover:text-white text-xl w-8 h-8 flex items-center justify-center
                               rounded-xl hover:bg-white/8 transition-all">✕</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-white/45 text-xs font-medium mb-2 uppercase tracking-wide">Judul *</label>
                    <input value={form.title} onChange={e => setForm({...form,title:e.target.value})}
                      placeholder="Judul konten..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm
                                 text-white placeholder-white/25 focus:outline-none focus:border-teal/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-white/45 text-xs font-medium mb-2 uppercase tracking-wide">Kategori</label>
                    <input value={form.category} onChange={e => setForm({...form,category:e.target.value})}
                      placeholder="Contoh: Penelitian"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm
                                 text-white placeholder-white/25 focus:outline-none focus:border-teal/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-white/45 text-xs font-medium mb-2 uppercase tracking-wide">URL Gambar</label>
                    <input value={form.imageUrl} onChange={e => setForm({...form,imageUrl:e.target.value})}
                      placeholder="https://..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm
                                 text-white placeholder-white/25 focus:outline-none focus:border-teal/50 transition-all" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-white/45 text-xs font-medium mb-2 uppercase tracking-wide">Deskripsi *</label>
                    <textarea value={form.description} onChange={e => setForm({...form,description:e.target.value})}
                      rows={5} placeholder="Isi konten lengkap..." 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm
                                 text-white placeholder-white/25 focus:outline-none focus:border-teal/50
                                 transition-all resize-none" />
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-5">
                  <button onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY); }}
                    className="border border-white/15 text-white/60 hover:text-white px-6 py-2.5 rounded-xl
                               text-sm font-heading font-semibold transition-all hover:border-white/30">
                    Batal
                  </button>
                  <button onClick={handleSave} disabled={busy}
                    className="bg-grad-teal text-navy font-heading font-bold text-sm px-7 py-2.5 rounded-xl
                               shadow-glow-teal hover:scale-105 transition-all disabled:opacity-60">
                    {busy ? 'Menyimpan...' : editId ? 'Perbarui' : 'Simpan'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Table */}
          <div className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/6 flex items-center justify-between">
              <h3 className="font-heading font-bold text-white text-sm">
                Daftar {TABS[tab].label} ({items.length})
              </h3>
              {busy && <div className="w-5 h-5 border-2 border-teal/30 border-t-teal rounded-full animate-spin" />}
            </div>
            <div className="divide-y divide-white/4">
              {items.map(item => (
                <div key={item.id}
                  className="flex gap-4 p-4 hover:bg-white/3 transition-colors items-start">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-ocean flex-shrink-0">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt="" className="w-full h-full object-cover"
                        onError={e => e.target.style.display='none'} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">
                        {TABS[tab].icon}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        {item.category && (
                          <span className={`text-[10px] font-heading font-bold px-2 py-0.5 rounded-full
                                           border inline-block mb-1 ${accentClass[TABS[tab].color]}`}>
                            {item.category}
                          </span>
                        )}
                        <h4 className="font-heading font-bold text-white text-sm leading-snug truncate">
                          {item.title}
                        </h4>
                        <p className="text-white/35 text-xs mt-1 line-clamp-2">{item.description}</p>
                        {item.local && (
                          <span className="text-amber/60 text-[10px] mt-1 block">⚠️ Data lokal (Firebase belum terhubung)</span>
                        )}
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button onClick={() => handleEdit(item)}
                          className="text-xs bg-teal/10 border border-teal/20 text-teal px-3 py-1.5
                                     rounded-xl hover:bg-teal/20 transition-all font-heading font-bold">
                          Edit
                        </button>
                        <button onClick={() => setDeleteId(item.id)}
                          className="text-xs bg-coral/10 border border-coral/20 text-coral px-3 py-1.5
                                     rounded-xl hover:bg-coral/20 transition-all font-heading font-bold">
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            onClick={() => setDeleteId(null)}>
            <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}}
              onClick={e => e.stopPropagation()}
              className="bg-deep border border-white/10 rounded-2xl p-6 max-w-sm w-full
                         shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <h3 className="font-heading font-bold text-white text-lg mb-2">Konfirmasi Hapus</h3>
              <p className="text-white/45 text-sm mb-6">Yakin ingin menghapus item ini? Tindakan ini tidak bisa dibatalkan.</p>
              <div className="flex gap-3 justify-end">
                <button onClick={() => setDeleteId(null)}
                  className="border border-white/15 text-white/60 px-5 py-2.5 rounded-xl text-sm
                             font-heading font-semibold hover:border-white/30 transition-all">
                  Batal
                </button>
                <button onClick={() => handleDelete(deleteId)}
                  className="bg-coral text-white px-6 py-2.5 rounded-xl text-sm font-heading font-bold
                             hover:bg-red-600 transition-all">
                  Hapus
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
