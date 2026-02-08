"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import History from "@/components/History";
import OptionList from "@/components/OptionList";
import Presets from "@/components/Presets";
import ResultCard from "@/components/ResultCard";
import SettingsModal from "@/components/SettingsModal";
import Toast from "@/components/Toast";
import {
  loadHistory,
  loadOptions,
  loadPreferences,
  saveHistory,
  saveOptions,
  savePreferences,
  type HistoryItem,
  type Language,
  type Option,
  type Preferences,
} from "@/lib/storage";

type InitialState = {
  options: Option[];
  preferences: Preferences;
  history: HistoryItem[];
  result: string | null;
  displayResult: string | null;
};

const DEFAULT_OPTIONS_BY_LANG: Record<Language, Option[]> = {
  es: [
    { id: "default-es-1", text: "Sí" },
    { id: "default-es-2", text: "No" },
  ],
  en: [
    { id: "default-en-1", text: "Yes" },
    { id: "default-en-2", text: "No" },
  ],
};

const PRESETS = [
  {
    id: "eat",
    label: { es: "Qué comer", en: "What to eat" },
    description: {
      es: "Preset rápido para decidir comida",
      en: "Quick preset for food decisions",
    },
    options: {
      es: ["Pizza", "Sushi", "Tacos", "Ensalada", "Pasta"],
      en: ["Pizza", "Sushi", "Tacos", "Salad", "Pasta"],
    },
  },
  {
    id: "do",
    label: { es: "Qué hacer", en: "What to do" },
    description: {
      es: "Preset rápido para decidir planes",
      en: "Quick preset for activity ideas",
    },
    options: {
      es: ["Salir a caminar", "Ver una serie", "Leer", "Entrenar", "Dormir"],
      en: ["Go for a walk", "Watch a show", "Read", "Workout", "Sleep"],
    },
  },
  {
    id: "yesno",
    label: { es: "Sí/No", en: "Yes/No" },
    description: {
      es: "Preset rápido para decidir entre sí o no",
      en: "Quick preset for yes or no",
    },
    options: {
      es: ["Sí", "No"],
      en: ["Yes", "No"],
    },
  },
] as const;

const COPY = {
  es: {
    appName: "Decide por mí",
    tagline: "Decisiones rápidas, sin fricción.",
    subtitle:
      "Agrega opciones, mezcla con estilo y comparte el resultado. Todo offline, listo para instalar.",
    settings: "Ajustes",
    optionsTitle: "Creador de opciones",
    optionsCount: (count: number) => `${count} opciones activas`,
    clearAll: "Limpiar todo",
    restoreDefaults: "Restaurar defaults",
    inputPlaceholder: "Escribe una opción y presiona Enter...",
    add: "Agregar",
    presetsTitle: "Presets rápidos",
    resultTitle: "Resultado",
    shuffling: "Barajando...",
    ready: "Listo",
    readyToDecide: "Listo para decidir",
    decide: "Decidir",
    deciding: "Decidiendo...",
    share: "Compartir",
    tip: "Consejo: agrega opciones distintas para mejores resultados.",
    minOptionsError: "Agrega al menos 2 opciones.",
    historyTitle: "Historial",
    clearHistory: "Borrar historial",
    historyEmpty: "Aún no hay decisiones guardadas.",
    historyCleared: "Historial borrado.",
    presetLoaded: (label: string) => `Preset “${label}” cargado.`,
    shareText: (result: string) => `Decide por mí: ${result}`,
    shareSuccess: "Resultado compartido.",
    shareCopied: "Copiado al portapapeles.",
    shareError: "No se pudo compartir.",
    optionEmpty: "Agrega opciones para empezar a decidir.",
    edit: "Editar",
    delete: "Eliminar",
    editAria: (text: string) => `Editar opción ${text}`,
    settingsTitle: "Ajustes",
    settingsClose: "Cerrar",
    soundLabel: "Sonido de ruleta",
    soundHint:
      "El sonido es sutil y se puede desactivar para mayor accesibilidad.",
    languageLabel: "Idioma",
    languageEs: "Español",
    languageEn: "English",
  },
  en: {
    appName: "Decide for me",
    tagline: "Fast decisions, zero friction.",
    subtitle:
      "Add options, shuffle with style, and share the result. Offline-first and install-ready.",
    settings: "Settings",
    optionsTitle: "Option builder",
    optionsCount: (count: number) => `${count} active options`,
    clearAll: "Clear all",
    restoreDefaults: "Restore defaults",
    inputPlaceholder: "Type an option and press Enter...",
    add: "Add",
    presetsTitle: "Quick presets",
    resultTitle: "Result",
    shuffling: "Shuffling...",
    ready: "Ready",
    readyToDecide: "Ready to decide",
    decide: "Decide",
    deciding: "Deciding...",
    share: "Share",
    tip: "Tip: add different options for better results.",
    minOptionsError: "Add at least 2 options.",
    historyTitle: "History",
    clearHistory: "Clear history",
    historyEmpty: "No decisions saved yet.",
    historyCleared: "History cleared.",
    presetLoaded: (label: string) => `Preset “${label}” loaded.`,
    shareText: (result: string) => `Decide for me: ${result}`,
    shareSuccess: "Result shared.",
    shareCopied: "Copied to clipboard.",
    shareError: "Unable to share.",
    optionEmpty: "Add options to start deciding.",
    edit: "Edit",
    delete: "Delete",
    editAria: (text: string) => `Edit option ${text}`,
    settingsTitle: "Settings",
    settingsClose: "Close",
    soundLabel: "Wheel sound",
    soundHint: "Sound is subtle and can be turned off for accessibility.",
    languageLabel: "Language",
    languageEs: "Spanish",
    languageEn: "English",
  },
} as const;

const MAX_HISTORY = 30;

const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;

const createOptions = (items: readonly string[]): Option[] =>
  items.map((text) => ({ id: makeId(), text }));

const getDefaultOptions = (language: Language): Option[] =>
  DEFAULT_OPTIONS_BY_LANG[language].map((option) => ({ ...option }));

const getInitialState = (): InitialState => {
  const fallbackPreferences: Preferences = { soundEnabled: true, language: "es" };
  const fallbackOptions = getDefaultOptions(fallbackPreferences.language);
  const storedPreferences = loadPreferences(fallbackPreferences);
  const storedOptions = loadOptions(
    getDefaultOptions(storedPreferences.language)
  );
  const storedHistory = loadHistory([]);
  const storedResult = storedHistory[0]?.result ?? null;
  const storedDisplay = storedResult ?? storedOptions[0]?.text ?? null;

  return {
    options: storedOptions.length > 0 ? storedOptions : fallbackOptions,
    preferences: storedPreferences,
    history: storedHistory,
    result: storedResult,
    displayResult: storedDisplay,
  };
};

export default function Home() {
  const initialStateRef = useRef<InitialState | null>(null);
  initialStateRef.current ??= getInitialState();
  const initialState = initialStateRef.current;

  const [options, setOptions] = useState<Option[]>(initialState.options);
  const [preferences, setPreferences] = useState<Preferences>(
    initialState.preferences
  );
  const [history, setHistory] = useState<HistoryItem[]>(initialState.history);
  const [newOption, setNewOption] = useState("");
  const [result, setResult] = useState<string | null>(initialState.result);
  const [displayResult, setDisplayResult] = useState<string | null>(
    initialState.displayResult
  );
  const [isDeciding, setIsDeciding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    tone?: "success" | "error";
  } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const intervalRef =
    useRef<ReturnType<typeof globalThis.setInterval> | null>(null);
  const timeoutRef =
    useRef<ReturnType<typeof globalThis.setTimeout> | null>(null);

  const copy = COPY[preferences.language];
  const locale = preferences.language === "es" ? "es-ES" : "en-US";

  useEffect(() => {
    const media = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return;
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    saveOptions(options);
    savePreferences(preferences);
    saveHistory(history);
  }, [options, preferences, history]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) globalThis.clearInterval(intervalRef.current);
      if (timeoutRef.current) globalThis.clearTimeout(timeoutRef.current);
    };
  }, []);

  const canDecide = options.length >= 2;
  const displayText = displayResult ?? copy.readyToDecide;

  const playTick = () => {
    if (!preferences.soundEnabled) return;
    const AudioContextCtor =
      (globalThis as typeof globalThis & {
        webkitAudioContext?: typeof AudioContext;
      }).AudioContext ??
      (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;

    try {
      audioContextRef.current ??= new AudioContextCtor();
      const context = audioContextRef.current;
      if (context.state === "suspended") {
        void context.resume();
      }
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.value = 920;
      gain.gain.value = 0.04;
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.03);
    } catch {
      // Ignore audio errors.
    }
  };

  const handleAddOption = () => {
    const trimmed = newOption.trim();
    if (!trimmed) return;
    const nextLength = options.length + 1;
    setOptions((prev) => [...prev, { id: makeId(), text: trimmed }]);
    setNewOption("");
    if (nextLength >= 2) setError(null);
  };

  const handleDeleteOption = (id: string) => {
    const nextLength = Math.max(0, options.length - 1);
    setOptions((prev) => prev.filter((option) => option.id !== id));
    if (nextLength >= 2) setError(null);
  };

  const handleUpdateOption = (id: string, text: string) => {
    setOptions((prev) =>
      prev.map((option) => (option.id === id ? { ...option, text } : option))
    );
  };

  const handleClearAll = () => {
    setOptions([]);
    setResult(null);
    setDisplayResult(null);
    setError(null);
  };

  const handleRestoreDefaults = () => {
    const defaults = getDefaultOptions(preferences.language);
    setOptions(defaults);
    setResult(null);
    setDisplayResult(defaults[0]?.text ?? null);
    setError(null);
  };

  const handlePreset = (id: string) => {
    const preset = PRESETS.find((item) => item.id === id);
    if (!preset) return;
    const nextOptions = createOptions(preset.options[preferences.language]);
    setOptions(nextOptions);
    setResult(null);
    setDisplayResult(nextOptions[0]?.text ?? null);
    setToast({ message: copy.presetLoaded(preset.label[preferences.language]) });
    setError(null);
  };

  const pushHistory = (value: string) => {
    const entry: HistoryItem = {
      id: makeId(),
      result: value,
      timestamp: Date.now(),
    };
    setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY));
  };

  const handleDecide = () => {
    if (!canDecide) {
      setError(copy.minOptionsError);
      return;
    }
    if (isDeciding) return;
    setError(null);
    setIsDeciding(true);

    const duration = prefersReducedMotion ? 600 : 1400;
    const tickInterval = prefersReducedMotion ? 140 : 80;
    let index = 0;

    intervalRef.current = globalThis.setInterval(() => {
      if (options.length === 0) return;
      index = (index + 1) % options.length;
      const current = options[index];
      setDisplayResult(current.text);
      playTick();
    }, tickInterval);

    timeoutRef.current = globalThis.setTimeout(() => {
      if (intervalRef.current) globalThis.clearInterval(intervalRef.current);
      const final =
        options[Math.floor(Math.random() * options.length)] ?? options[0];
      if (final) {
        setResult(final.text);
        setDisplayResult(final.text);
        pushHistory(final.text);
      }
      setIsDeciding(false);
    }, duration);
  };

  const handleShare = async () => {
    if (!result) return;
    const text = copy.shareText(result);
    try {
      if (navigator.share) {
        await navigator.share({ title: copy.appName, text });
        setToast({ message: copy.shareSuccess });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setToast({ message: copy.shareCopied });
        return;
      }
      setToast({ message: copy.shareError, tone: "error" });
    } catch {
      setToast({ message: copy.shareError, tone: "error" });
    }
  };

  const presetsForView = useMemo(
    () =>
      PRESETS.map((preset) => ({
        id: preset.id,
        label: preset.label[preferences.language],
        description: preset.description[preferences.language],
      })),
    [preferences.language]
  );
  const optionsKey = useMemo(
    () => options.map((option) => option.id).join("|"),
    [options]
  );

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#0b0f14] text-slate-100"
      suppressHydrationWarning
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_15%_10%,rgba(56,189,248,0.18),transparent_60%),radial-gradient(700px_500px_at_80%_0%,rgba(56,189,248,0.12),transparent_55%)]" />
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              {copy.appName}
            </p>
            <h1 className="text-3xl font-semibold text-slate-100 sm:text-4xl md:text-5xl font-display">
              {copy.tagline}
            </h1>
            <p className="max-w-xl text-sm text-slate-400 sm:text-base">
              {copy.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="rounded-full border border-slate-800/70 bg-slate-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-slate-500/80 hover:text-white"
              onClick={() => setSettingsOpen(true)}
            >
              {copy.settings}
            </button>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="order-2 space-y-6 lg:order-1">
            <div className="rounded-3xl border border-slate-800/70 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/40">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                    {copy.optionsTitle}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {copy.optionsCount(options.length)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-full border border-slate-800/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-slate-500/80 hover:text-white"
                    onClick={handleClearAll}
                  >
                    {copy.clearAll}
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-slate-800/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-slate-500/80 hover:text-white"
                    onClick={handleRestoreDefaults}
                  >
                    {copy.restoreDefaults}
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    className="flex-1 rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/70"
                    placeholder={copy.inputPlaceholder}
                    value={newOption}
                    onChange={(event) => setNewOption(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleAddOption();
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="rounded-2xl border border-slate-700/70 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500/80 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={handleAddOption}
                    disabled={!newOption.trim()}
                  >
                    {copy.add}
                  </button>
                </div>
                <OptionList
                  key={optionsKey}
                  options={options}
                  onDelete={handleDeleteOption}
                  onUpdate={handleUpdateOption}
                  copy={{
                    empty: copy.optionEmpty,
                    edit: copy.edit,
                    delete: copy.delete,
                    editAria: copy.editAria,
                  }}
                />
              </div>
            </div>
            <Presets
              presets={presetsForView}
              onSelect={handlePreset}
              title={copy.presetsTitle}
            />
          </div>

          <div className="order-1 space-y-6 lg:order-2">
            <ResultCard
              displayText={displayText}
              isDeciding={isDeciding}
              canDecide={canDecide}
              onDecide={handleDecide}
              onShare={handleShare}
              hasResult={Boolean(result)}
              error={error}
              copy={{
                title: copy.resultTitle,
                shuffling: copy.shuffling,
                ready: copy.ready,
                deciding: copy.deciding,
                decide: copy.decide,
                share: copy.share,
                tip: copy.tip,
              }}
            />
            <History
              items={history}
              locale={locale}
              onClear={() => {
                setHistory([]);
                setToast({ message: copy.historyCleared });
              }}
              copy={{
                title: copy.historyTitle,
                clear: copy.clearHistory,
                empty: copy.historyEmpty,
              }}
            />
          </div>
        </section>
      </main>

      {toast && (
        <Toast
          message={toast.message}
          tone={toast.tone}
          onDismiss={() => setToast(null)}
        />
      )}

      <SettingsModal
        open={settingsOpen}
        soundEnabled={preferences.soundEnabled}
        language={preferences.language}
        onSoundChange={(value) =>
          setPreferences((prev) => ({ ...prev, soundEnabled: value }))
        }
        onLanguageChange={(value) =>
          setPreferences((prev) => ({ ...prev, language: value }))
        }
        onClose={() => setSettingsOpen(false)}
        copy={{
          title: copy.settingsTitle,
          close: copy.settingsClose,
          soundLabel: copy.soundLabel,
          soundHint: copy.soundHint,
          languageLabel: copy.languageLabel,
          languageEs: copy.languageEs,
          languageEn: copy.languageEn,
        }}
      />
    </div>
  );
}
