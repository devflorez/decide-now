type Preset = {
  id: string;
  label: string;
  description: string;
};

type PresetsProps = {
  presets: Preset[];
  onSelect: (id: string) => void;
  title: string;
};

export default function Presets({ presets, onSelect, title }: Readonly<PresetsProps>) {
  return (
    <div className="rounded-3xl border border-slate-800/70 bg-slate-950/60 p-6">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
        {title}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-slate-400/80 hover:text-white"
            onClick={() => onSelect(preset.id)}
            aria-label={preset.description}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
