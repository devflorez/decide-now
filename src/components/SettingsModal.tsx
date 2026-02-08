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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur">
      <dialog
        open
        aria-labelledby="settings-title"
        className="w-full max-w-md animate-[float-in_400ms_ease] rounded-3xl border border-slate-800/70 bg-slate-950/90 p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2
            id="settings-title"
            className="text-lg font-semibold text-slate-100"
          >
            {copy.title}
          </h2>
          <button
            type="button"
            className="rounded-full border border-slate-800/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-slate-500/80 hover:text-white"
            onClick={onClose}
          >
            {copy.close}
          </button>
        </div>
        <div className="mt-6 space-y-4">
          <label className="flex items-center justify-between rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3 text-sm text-slate-200">
            <span>{copy.soundLabel}</span>
            <button
              type="button"
              onClick={() => onSoundChange(!soundEnabled)}
              className={`relative h-7 w-12 rounded-full transition ${
                soundEnabled ? "bg-sky-400" : "bg-slate-700"
              }`}
              role="switch"
              aria-checked={soundEnabled ? "true" : "false"}
            >
              <span
                className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition ${
                  soundEnabled ? "translate-x-5" : ""
                }`}
              />
            </button>
          </label>
          <p className="text-xs text-slate-500">{copy.soundHint}</p>
          <div className="rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3 text-sm text-slate-200">
            <div className="flex items-center justify-between">
              <span>{copy.languageLabel}</span>
              <div className="inline-flex rounded-full border border-slate-700/70 bg-slate-950/70 p-1 text-xs font-semibold uppercase tracking-wide text-slate-300">
                <button
                  type="button"
                  className={`rounded-full px-3 py-1 transition ${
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
                  className={`rounded-full px-3 py-1 transition ${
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
      </dialog>
    </div>
  );
}
