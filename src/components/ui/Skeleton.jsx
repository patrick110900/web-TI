export function CardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/6 bg-white/3">
      <div className="h-48 bg-gradient-to-r from-white/4 via-white/8 to-white/4 bg-[length:200%_100%] animate-shimmer" />
      <div className="p-5 space-y-3">
        <div className="h-3 rounded-full bg-white/6 w-1/4 animate-shimmer bg-[length:200%_100%]" />
        <div className="h-4 rounded-full bg-white/8 w-3/4 animate-shimmer bg-[length:200%_100%]" />
        <div className="h-3 rounded-full bg-white/5 w-full animate-shimmer bg-[length:200%_100%]" />
        <div className="h-3 rounded-full bg-white/5 w-4/5 animate-shimmer bg-[length:200%_100%]" />
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-pulse">
      <div className="h-4 bg-white/8 rounded-full w-1/4 mb-8" />
      <div className="h-80 bg-white/6 rounded-2xl mb-8" />
      <div className="h-10 bg-white/8 rounded-xl w-3/4 mb-4" />
      <div className="h-4 bg-white/6 rounded-full w-1/3 mb-10" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-4 bg-white/5 rounded-full" style={{ width: `${80+Math.random()*18}%` }} />
        ))}
      </div>
    </div>
  );
}
