export default function Loading() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="h-20 border-b border-surface-border bg-white/80" />
      <div className="bg-navy-950 py-24">
        <div className="container-ix space-y-6">
          <div className="h-6 w-48 animate-pulse rounded-full bg-white/15" />
          <div className="h-14 w-full max-w-2xl animate-pulse rounded-xl bg-white/15" />
          <div className="h-6 w-full max-w-xl animate-pulse rounded-lg bg-white/10" />
          <div className="mt-8 h-24 w-full max-w-4xl animate-pulse rounded-2xl bg-white/10" />
        </div>
      </div>
      <div className="container-ix py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-80 animate-pulse rounded-2xl border border-surface-border bg-surface-muted"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
