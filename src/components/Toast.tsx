import { useEffect } from "react";

type ToastProps = {
  message: string;
  tone?: "success" | "error";
  onDismiss: () => void;
  duration?: number;
};

export default function Toast({
  message,
  tone = "success",
  onDismiss,
  duration = 2600,
}: Readonly<ToastProps>) {
  useEffect(() => {
    const timer = globalThis.setTimeout(() => onDismiss(), duration);
    return () => globalThis.clearTimeout(timer);
  }, [duration, onDismiss]);

  return (
    <div className="fixed bottom-6 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 px-4">
      <div
        className={`animate-[float-in_350ms_ease] rounded-full border px-4 py-3 text-center text-sm font-semibold shadow-xl ${
          tone === "error"
            ? "border-rose-400/50 bg-rose-500/20 text-rose-100"
            : "border-sky-400/50 bg-sky-400/20 text-sky-50"
        }`}
      >
        {message}
      </div>
    </div>
  );
}
