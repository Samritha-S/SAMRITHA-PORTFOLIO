import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-2xl border border-[var(--accent-gold)]/40 bg-[var(--bg-elevated)] p-8 text-center shadow-lg space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[var(--accent-gold)]">
          404 • Page Not Found
        </span>
        <h1 className="font-serif text-3xl font-normal">
          This page wandered off
        </h1>
        <p className="text-sm text-[var(--text-primary)]/80 leading-relaxed">
          The route you requested does not exist. Head back to the portfolio home page.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-primary)] text-[var(--text-on-dark)] text-sm font-medium hover:brightness-105 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
