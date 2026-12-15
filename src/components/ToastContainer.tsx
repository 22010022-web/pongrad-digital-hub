"use client";

import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ToastItem } from "@/types/hub";

interface ToastContainerProps {
  toasts: ToastItem[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const styleClass =
          toast.type === "success"
            ? "bg-emerald-900 text-white border-emerald-700"
            : toast.type === "error"
            ? "bg-rose-900 text-white border-rose-700"
            : "bg-purple-950 text-white border-pink-500/40";

        return (
          <div
            key={toast.id}
            className={`toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-xl text-sm font-medium ${styleClass}`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
            ) : toast.type === "error" ? (
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-300" />
            ) : (
              <Info className="w-5 h-5 flex-shrink-0 text-pink-400" />
            )}
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
