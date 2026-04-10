import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PROGRAMS_DATA } from '../utils/realData';
import DetailView from '../components/detail/DetailView';
import { DetailSkeleton } from '../components/ui/Skeleton';

export default function ProgramDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => {
      setItem(PROGRAMS_DATA.find(p => p.id === id) || null);
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
  }, [id]);
  if (loading) return <DetailSkeleton />;
  if (!item) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-navy text-white/30">
      <div className="text-6xl mb-4">🔍</div>
      <p className="font-heading text-xl text-white/40">Program tidak ditemukan</p>
    </div>
  );
  return <DetailView item={item} label="Program Studi" />;
}
