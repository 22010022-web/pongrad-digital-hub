"use client";

import { AlertTriangle, Loader2 } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  isBusy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmModal({
  isOpen,
  title,
  message,
  isBusy = false,
  onCancel,
  onConfirm,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-center justify-center min-h-screen px-4 text-center">
        <div
          onClick={onCancel}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        <div className="relative inline-block w-full max-w-sm p-6 bg-white rounded-3xl shadow-2xl border border-slate-100">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg font-bold text-slate-800">
            {title}
          </h3>
          <p className="text-sm text-slate-500 mt-1.5">{message}</p>
          <div className="flex gap-3 mt-6">
            <button
              onClick={onCancel}
              type="button"
              disabled={isBusy}
              className="flex-1 px-4 py-2.5 rounded-xl text-sm font-heading font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              onClick={onConfirm}
              type="button"
              disabled={isBusy}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-heading font-medium text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
            >
              {isBusy && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>ยืนยัน</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
