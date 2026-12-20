"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        setError(json?.error || "Authentication failed.");
        return;
      }
      router.replace("/admin/visitors");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#020B18] text-[#EAE9DF]">
      <div className="w-full max-w-sm rounded-2xl border border-[#C9A24B]/30 bg-[#07182B] p-7 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#020B18] border border-[#C9A24B]/40 flex items-center justify-center text-[#C9A24B]">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C9A24B]">
              Private Area
            </p>
            <h1 className="font-serif text-2xl font-medium text-[#F5EFE8]">
              Visitor Analytics
            </h1>
          </div>
        </div>

        <p className="text-xs text-[#EAE9DF]/70 leading-relaxed mb-6">
          Enter your admin password to view approximate visitor analytics for{" "}
          <span className="font-mono text-[#C9A24B]">samritha-s.vercel.app</span>.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium text-[#EAE9DF]/85 mb-1.5"
            >
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#020B18] border border-[#C9A24B]/30 text-sm text-[#F5EFE8] placeholder-[#EAE9DF]/35 focus:outline-none focus:border-[#C9A24B] transition-colors"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs text-red-200 bg-red-950/50 border border-red-400/40 rounded-lg px-3 py-2"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#C9A24B] text-[#020B18] font-semibold text-sm py-2.5 hover:brightness-105 disabled:opacity-60 transition-all cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Signing in…" : "Unlock Dashboard"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#EAE9DF]/10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#EAE9DF]/65 hover:text-[#C9A24B] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
