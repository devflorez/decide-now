import type { HistoryItem } from "@/lib/storage";

type HistoryProps = {
  items: HistoryItem[];
  onClear: () => void;
  copy: {
    title: string;
    clear: string;
    empty: string;
  };
  locale: string;
};

export default function History({ items, onClear, copy, locale }: Readonly<HistoryProps>) {
  return (
    <div className="rounded-3xl border border-slate-800/70 bg-slate-950/60 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
          {copy.title}
        </h3>
        <button
          type="button"
          className="rounded-full border border-slate-800/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-slate-500/80 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          onClick={onClear}
          disabled={items.length === 0}
        >
          {copy.clear}
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {items.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-800/70 bg-slate-900/40 px-4 py-4 text-sm text-slate-400">
            {copy.empty}
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-100">
                  {item.result}
                </p>
                <p className="text-xs text-slate-500">
                  {new Date(item.timestamp).toLocaleString(locale, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
