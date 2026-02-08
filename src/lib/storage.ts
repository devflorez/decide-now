export type Option = {
  id: string;
  text: string;
};

export type Language = "es" | "en";

export type Preferences = {
  soundEnabled: boolean;
  language: Language;
};

export type HistoryItem = {
  id: string;
  result: string;
  timestamp: number;
};

const STORAGE_KEYS = {
  options: "decide-options",
  preferences: "decide-preferences",
  history: "decide-history",
} as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isOption = (value: unknown): value is Option =>
  isRecord(value) &&
  typeof value.id === "string" &&
  typeof value.text === "string";

const isLanguage = (value: unknown): value is Language =>
  value === "es" || value === "en";

const normalizePreferences = (
  value: unknown,
  fallback: Preferences
): Preferences => {
  if (!isRecord(value) || typeof value.soundEnabled !== "boolean") {
    return fallback;
  }
  return {
    soundEnabled: value.soundEnabled,
    language: isLanguage(value.language) ? value.language : fallback.language,
  };
};

const isHistoryItem = (value: unknown): value is HistoryItem =>
  isRecord(value) &&
  typeof value.id === "string" &&
  typeof value.result === "string" &&
  typeof value.timestamp === "number";

const isOptionArray = (value: unknown): value is Option[] =>
  Array.isArray(value) && value.every(isOption);

const isHistoryArray = (value: unknown): value is HistoryItem[] =>
  Array.isArray(value) && value.every(isHistoryItem);

const readJSON = (key: string): unknown => {
  if (globalThis.window === undefined) return null;
  try {
    const raw = globalThis.window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
};

const writeJSON = (key: string, value: unknown): void => {
  if (globalThis.window === undefined) return;
  try {
    globalThis.window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors (private mode, quota, etc.)
  }
};

export const loadOptions = (fallback: Option[]): Option[] => {
  const data = readJSON(STORAGE_KEYS.options);
  return isOptionArray(data) ? data : fallback;
};

export const saveOptions = (options: Option[]): void => {
  writeJSON(STORAGE_KEYS.options, options);
};

export const loadPreferences = (fallback: Preferences): Preferences => {
  const data = readJSON(STORAGE_KEYS.preferences);
  return normalizePreferences(data, fallback);
};

export const savePreferences = (preferences: Preferences): void => {
  writeJSON(STORAGE_KEYS.preferences, preferences);
};

export const loadHistory = (fallback: HistoryItem[]): HistoryItem[] => {
  const data = readJSON(STORAGE_KEYS.history);
  return isHistoryArray(data) ? data : fallback;
};

export const saveHistory = (history: HistoryItem[]): void => {
  writeJSON(STORAGE_KEYS.history, history);
};
