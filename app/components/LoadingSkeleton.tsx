export default function LoadingSkeleton() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Nav skeleton */}
      <div className="fixed top-0 left-0 right-0 z-50 py-5 px-6 flex justify-between items-center bg-white/80">
        <div className="skeleton h-6 w-36 rounded-full" />
        <div className="hidden md:flex gap-6">
          {[80, 64, 72, 60].map((w, i) => (
            <div key={i} className="skeleton h-4 rounded-full" style={{ width: w }} />
          ))}
        </div>
        <div className="skeleton h-10 w-32 rounded-full" />
      </div>

      {/* Hero skeleton */}
      <div className="pt-32 pb-20 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            {[3,4,3].map((w, i) => <div key={i} className="skeleton h-6 w-16 rounded-full" />)}
          </div>
          <div className="skeleton h-16 w-4/5 rounded-xl" />
          <div className="skeleton h-10 w-3/5 rounded-xl" />
          <div className="skeleton h-5 w-full rounded-lg" />
          <div className="skeleton h-5 w-4/5 rounded-lg" />
          <div className="flex gap-3 mt-4">
            <div className="skeleton h-12 w-40 rounded-full" />
            <div className="skeleton h-12 w-32 rounded-full" />
          </div>
        </div>
        <div className="skeleton rounded-3xl" style={{ aspectRatio: '4/5' }} />
      </div>
    </div>
  )
}
