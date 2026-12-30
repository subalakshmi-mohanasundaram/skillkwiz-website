"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText?: string;
  onContinue: () => void;
  onClose?: () => void;
  demoNote?: string;
}

export default function SuccessMessage({
  title,
  message,
  buttonText = "Continue",
  onContinue,
  onClose,
  demoNote = "Frontend demo only — no data was sent to a backend server.",
}: SuccessMessageProps) {
  const [mounted, setMounted] = useState(false);
  const handleClose = onClose ?? onContinue;

  useEffect(() => {
    setMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [handleClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 text-center shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 ring-8 ring-emerald-50">
          <CheckCircle2 className="h-9 w-9 text-emerald-600" />
        </div>

        <h2
          id="success-modal-title"
          className="text-2xl font-bold text-[#00418d] mb-2"
        >
          {title}
        </h2>

        <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">
          {message}
        </p>

        {demoNote && (
          <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 mb-6">
            {demoNote}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onContinue}
            className="w-full sm:w-auto px-8 py-2.5 rounded-full bg-[#00418d] hover:bg-[#042578] text-white font-semibold transition-colors shadow-md"
          >
            {buttonText}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium transition-colors"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
