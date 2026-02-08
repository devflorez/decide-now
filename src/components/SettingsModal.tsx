import { useEffect } from "react";

type SettingsModalProps = {
  open: boolean;
  soundEnabled: boolean;
  language: "es" | "en";
  onClose: () => void;
  onSoundChange: (value: boolean) => void;
  onLanguageChange: (value: "es" | "en") => void;
  copy: {
    title: string;
    close: string;
    soundLabel: string;
    soundHint: string;
    languageLabel: string;
    languageEs: string;
    languageEn: string;
  };
};

export default function SettingsModal({
  open,
  soundEnabled,
  language,
  onClose,
  onSoundChange,
  onLanguageChange,
  copy,
}: Readonly<SettingsModalProps>) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    globalThis.addEventListener("keydown", handleKey);
    return () => globalThis.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-md backdrop-saturate-150">
      <dialog
        open
        aria-labelledby="settings-title"
        className="fixed left-1/2 top-1/2 m-0 w-[min(92vw,34rem)] -translate-x-1/2 -translate-y-1/2 animate-[float-in_320ms_ease] border-0 bg-transparent p-0 text-left text-slate-100"
      >
        <div className="relative rounded-[28px] bg-slate-950/90 p-6 shadow-[0_30px_80px_rgba(4,6,12,0.7)] ring-1 ring-slate-800/70 backdrop-blur-xl">
          <div className="absolute inset-x-10 -top-2 h-1 rounded-full bg-gradient-to-r from-transparent via-sky-400/80 to-transparent" />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                {copy.title}
              </p>
              <h2
                id="settings-title"
                className="mt-2 text-2xl font-semibold text-slate-100"
              >
                {copy.title}
              </h2>
            </div>
            <button
              type="button"
              className="rounded-full border border-slate-800/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-slate-500/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70"
              onClick={onClose}
            >
              {copy.close}
            </button>
          </div>

          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-slate-800/70 bg-slate-900/80 px-4 py-4">
              <div className="flex items-center justify-between gap-4 text-sm text-slate-200">
                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {copy.soundLabel}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{copy.soundHint}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSoundChange(!soundEnabled)}
                  className={`relative h-8 w-14 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 ${
                    soundEnabled
                      ? "bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.35)]"
                      : "bg-slate-700"
                  }`}
                  role="switch"
                  aria-checked={soundEnabled ? "true" : "false"}
                >
                  <span
                    className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition ${
                      soundEnabled ? "translate-x-6" : ""
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-4 text-sm text-slate-200">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {copy.languageLabel}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {copy.languageLabel}
                  </p>
                </div>
                <div className="inline-flex items-center rounded-full border border-slate-700/70 bg-slate-950/70 p-1 text-xs font-semibold uppercase tracking-wide text-slate-300">
                  <button
                    type="button"
                    className={`rounded-full px-3 py-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 ${
                      language === "es"
                        ? "bg-sky-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                    onClick={() => onLanguageChange("es")}
                  >
                    {copy.languageEs}
                  </button>
                  <button
                    type="button"
                    className={`rounded-full px-3 py-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 ${
                      language === "en"
                        ? "bg-sky-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                    onClick={() => onLanguageChange("en")}
                  >
                    {copy.languageEn}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
