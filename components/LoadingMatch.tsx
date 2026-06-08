export function LoadingMatch() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-glow">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-sky-100 border-t-coral" />
      </div>
      <h1 className="hero-title text-4xl font-black text-ink">Matching your vibe with the best package options...</h1>
      <p className="mt-3 text-base leading-7 text-slate-600">
        Checking the mock supplier shelf for the stays, flights, and little tradeoffs that matter.
      </p>
      <div className="mt-8 grid w-full gap-3">
        <div className="h-3 animate-pulse rounded-full bg-slate-200" />
        <div className="h-3 w-4/5 animate-pulse rounded-full bg-slate-200" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-slate-200" />
      </div>
    </div>
  );
}
