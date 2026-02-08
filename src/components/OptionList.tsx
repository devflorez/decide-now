import { useState } from "react";
import type { Option } from "@/lib/storage";

type OptionListProps = {
  options: Option[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  copy: {
    empty: string;
    edit: string;
    delete: string;
    editAria: (text: string) => string;
  };
};

export default function OptionList({
  options,
  onDelete,
  onUpdate,
  copy,
}: Readonly<OptionListProps>) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const startEdit = (option: Option) => {
    setEditingId(option.id);
    setDraft(option.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft("");
  };

  const commitEdit = () => {
    if (!editingId) return;
    const trimmed = draft.trim();
    if (!trimmed) {
      cancelEdit();
      return;
    }
    onUpdate(editingId, trimmed);
    cancelEdit();
  };

  if (options.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-700/60 bg-slate-900/50 px-4 py-6 text-center text-sm text-slate-400">
        {copy.empty}
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {options.map((option, index) => {
        const isEditing = editingId === option.id;
        return (
          <li
            key={option.id}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-800/70 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 transition hover:border-slate-600/70"
          >
            <div className="flex flex-1 items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              {isEditing ? (
                <input
                  className="w-full rounded-lg border border-slate-700/60 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-400/80"
                  value={draft}
                  aria-label={copy.editAria(option.text)}
                  autoFocus
                  onChange={(event) => setDraft(event.target.value)}
                  onBlur={commitEdit}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      commitEdit();
                    }
                    if (event.key === "Escape") {
                      event.preventDefault();
                      cancelEdit();
                    }
                  }}
                />
              ) : (
                <button
                  type="button"
                  className="flex-1 text-left text-base font-medium text-slate-100 transition hover:text-white"
                  onDoubleClick={() => startEdit(option)}
                  aria-label={copy.editAria(option.text)}
                >
                  {option.text}
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              {!isEditing && (
                <button
                  type="button"
                  className="rounded-full border border-slate-800/70 bg-slate-900/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-slate-500/80 hover:text-white"
                  onClick={() => startEdit(option)}
                >
                  {copy.edit}
                </button>
              )}
              <button
                type="button"
                className="rounded-full border border-transparent bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-200 transition hover:border-rose-400/60 hover:bg-rose-500/20"
                onClick={() => onDelete(option.id)}
              >
                {copy.delete}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
