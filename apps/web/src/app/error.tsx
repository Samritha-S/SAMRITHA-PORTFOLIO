"use client";

import React, { useEffect } from "react";
import { RotateCcw, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-2xl border border-[var(--accent-gold)]/40 bg-[var(--bg-elevated)] p-8 text-center shadow-lg space-y-4">
        <div className="w-12 h-12 rounded-full bg-[var(--bg-base)] border border-[var(--accent-gold)]/40 flex items-center justify-center mx-auto text-[var(--accent-gold)]">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-2xl font-normal">
          Something went wrong
        </h1>
        <p className="text-sm text-[var(--text-primary)]/80 leading-relaxed">
          An unexpected error occurred while rendering this page. You can try reloading this view below.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-primary)] text-[var(--text-on-dark)] text-sm font-medium hover:brightness-105 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Try Again
        </button>
      </div>
    </div>
  );
}
