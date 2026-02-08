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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 py-6 backdrop-blur">
      <dialog
        open
        aria-labelledby="settings-title"
        className="m-0 w-full max-w-md animate-[float-in_400ms_ease] border-0 bg-transparent p-0 text-left text-slate-100"
      >
        <div className="rounded-3xl bg-linear-to-br from-slate-800/80 via-slate-900/80 to-slate-800/60 p-px shadow-2xl shadow-black/60">
          <div className="rounded-[calc(1.5rem-1px)] bg-slate-950/90 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <h2
                id="settings-title"
                className="text-lg font-semibold text-slate-100"
              >
                {copy.title}
              </h2>
              <button
                type="button"
                className="rounded-full border border-slate-800/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-slate-500/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70"
                onClick={onClose}
              >
                {copy.close}
              </button>
            </div>
            <div className="mt-6 space-y-5">
              <label className="flex items-center justify-between rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3 text-sm text-slate-200">
                <span>{copy.soundLabel}</span>
                <button
                  type="button"
                  onClick={() => onSoundChange(!soundEnabled)}
                  className={`relative h-8 w-14 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 ${
                    soundEnabled
                      ? "bg-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.35)]"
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
              </label>
              <p className="text-xs text-slate-500">{copy.soundHint}</p>
              <div className="rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3 text-sm text-slate-200">
                <div className="flex items-center justify-between gap-3">
                  <span>{copy.languageLabel}</span>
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
        </div>
      </dialog>
    </div>
  );
}
