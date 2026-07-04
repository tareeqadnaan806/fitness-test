export function LoadingSkeleton() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[80] animate-pulse bg-[#0B0B0B]">
      <div className="section-shell flex min-h-screen items-center justify-center">
        <div className="grid w-full gap-5 sm:grid-cols-3">
          <div className="h-52 rounded-3xl bg-white/5" />
          <div className="h-52 rounded-3xl bg-white/10 sm:translate-y-10" />
          <div className="h-52 rounded-3xl bg-white/5" />
        </div>
      </div>
    </div>
  );
}
