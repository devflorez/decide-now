type ResultCardProps = {
  displayText: string;
  isDeciding: boolean;
  canDecide: boolean;
  onDecide: () => void;
  onShare: () => void;
  hasResult: boolean;
  error?: string | null;
  copy: {
    title: string;
    shuffling: string;
    ready: string;
    deciding: string;
    decide: string;
    share: string;
    tip: string;
  };
};

export default function ResultCard({
  displayText,
  isDeciding,
  canDecide,
  onDecide,
  onShare,
  hasResult,
  error,
  copy,
}: Readonly<ResultCardProps>) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-800/70 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_55%)]" />
      <div className="relative space-y-5">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
          <span>{copy.title}</span>
          {isDeciding ? (
            <span className="text-sky-300">{copy.shuffling}</span>
          ) : (
            <span className="text-slate-500">{copy.ready}</span>
          )}
        </div>
        <div className="rounded-2xl border border-slate-800/70 bg-slate-900/80 px-5 py-6 text-center">
          <p className="text-2xl font-semibold text-slate-100 sm:text-3xl font-display">
            {displayText}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="group relative flex-1 rounded-full bg-linear-to-r from-sky-400 via-cyan-300 to-emerald-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/80 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={onDecide}
            disabled={!canDecide || isDeciding}
          >
            <span className="relative z-10">
              {isDeciding ? copy.deciding : copy.decide}
            </span>
            <span className="absolute inset-0 rounded-full opacity-0 transition group-hover:opacity-100 group-hover:blur-2xl group-hover:animate-[pulse-glow_1.6s_ease-in-out_infinite]" />
          </button>
          <button
            type="button"
            className="flex-1 rounded-full border border-slate-700/70 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400/80 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            onClick={onShare}
            disabled={!hasResult}
          >
            {copy.share}
          </button>
        </div>
        {error ? (
          <p className="text-sm text-rose-200">{error}</p>
        ) : (
          <p className="text-xs text-slate-500">{copy.tip}</p>
        )}
      </div>
    </div>
  );
}
