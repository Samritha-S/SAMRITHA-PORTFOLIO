"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  Globe2,
  Info,
  Laptop,
  Link2,
  LogOut,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Users,
} from "lucide-react";

type RangeKey = "24h" | "7d" | "30d" | "all";

interface CountEntry {
  label: string;
  sublabel?: string;
  count: number;
}

interface RecentVisit {
  id: string;
  visitedAt: string;
  path: string;
  city: string | null;
  region: string | null;
  country: string | null;
  referrerHost: string;
  referrer: string | null;
  deviceType: string;
  browser: string | null;
  os: string | null;
}

interface VisitorsResponse {
  configured: boolean;
  tableMissing: boolean;
  error?: string;
  errorCode?: string;
  diagnostics?: {
    hasUrl: boolean;
    urlSource: string | null;
    hasSecretKey: boolean;
    keySource: string | null;
    keyFormat: string;
  };
  summary: {
    totalVisits: number;
    uniqueVisitors: number;
    countriesCount: number;
    topCity: string | null;
    topCities: CountEntry[];
    topCountries: CountEntry[];
    referrers: CountEntry[];
    devices: CountEntry[];
  };
  recent: RecentVisit[];
}

const RANGES: { key: RangeKey; label: string }[] = [
  { key: "24h", label: "24h" },
  { key: "7d", label: "7d" },
  { key: "30d", label: "30d" },
  { key: "all", label: "All Time" },
];

function formatLocation(city: string | null, region: string | null, country: string | null): string {
  const parts = [city, region, country].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "Unknown (local / unavailable)";
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function VisitorsDashboard() {
  const router = useRouter();
  const [range, setRange] = useState<RangeKey>("30d");
  const [data, setData] = useState<VisitorsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorMeta, setErrorMeta] = useState<string | null>(null);

  const loadData = useCallback(
    async (selectedRange: RangeKey) => {
      setLoading(true);
      setError(null);
      setErrorMeta(null);
      try {
        const res = await fetch(`/api/admin/visitors?range=${selectedRange}`, {
          cache: "no-store",
        });
        if (res.status === 401) {
          router.replace("/admin/login");
          return;
        }
        const json = (await res.json()) as VisitorsResponse;
        if (!res.ok) {
          setError(json.error || "Failed to load analytics.");
          if (json.diagnostics) {
            setErrorMeta(
              `code=${json.errorCode ?? "error"} · url=${json.diagnostics.urlSource ?? "missing"} · key=${json.diagnostics.keySource ?? "missing"} (${json.diagnostics.keyFormat})`
            );
          }
          return;
        }
        setData(json);
      } catch {
        setError("Network error while loading analytics.");
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/visitors?range=${range}`, { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          router.replace("/admin/login");
          return;
        }
        const json = (await res.json()) as VisitorsResponse;
        if (!active) return;
        if (!res.ok) {
          setError(json.error || "Failed to load analytics.");
          if (json.diagnostics) {
            setErrorMeta(
              `code=${json.errorCode ?? "error"} · url=${json.diagnostics.urlSource ?? "missing"} · key=${json.diagnostics.keySource ?? "missing"} (${json.diagnostics.keyFormat})`
            );
          }
          return;
        }
        setError(null);
        setErrorMeta(null);
        setData(json);
      })
      .catch(() => {
        if (active) setError("Network error while loading analytics.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [range, router]);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" }).catch(() => {});
    router.replace("/admin/login");
    router.refresh();
  };

  const summary = data?.summary;
  const maxCity = summary?.topCities[0]?.count || 1;
  const maxCountry = summary?.topCountries[0]?.count || 1;
  const maxRef = summary?.referrers[0]?.count || 1;
  const maxDevice = summary?.devices[0]?.count || 1;

  return (
    <main className="min-h-screen bg-[#020B18] text-[#EAE9DF] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C9A24B]/20">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C9A24B]">
              Private Analytics · samritha-s.vercel.app
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5EFE8] mt-1">
              Visitor Insights
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-lg border border-[#C9A24B]/25 bg-[#07182B] p-1">
              {RANGES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRange(r.key)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                    range === r.key
                      ? "bg-[#C9A24B] text-[#020B18] font-semibold"
                      : "text-[#EAE9DF]/70 hover:text-[#F5EFE8]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => loadData(range)}
              aria-label="Refresh analytics"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C9A24B]/25 bg-[#07182B] text-xs text-[#EAE9DF]/85 hover:border-[#C9A24B] cursor-pointer transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#EAE9DF]/15 bg-[#07182B] text-xs text-[#EAE9DF]/80 hover:border-[#C9A24B]/60 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Portfolio
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-400/30 bg-red-950/30 text-xs text-red-200 hover:bg-red-950/55 cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </header>

        {/* Privacy & Accuracy Notice */}
        <div className="rounded-xl border border-[#C9A24B]/25 bg-[#07182B]/70 p-4 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
          <p className="text-xs text-[#EAE9DF]/75 leading-relaxed">
            City-level IP geolocation from Vercel headers is{" "}
            <strong className="text-[#F5EFE8]">approximate</strong> and may be affected by VPNs,
            mobile carriers, and ISP routing. Raw IP addresses, names, emails, and exact addresses
            are never stored — unique visitors are estimated via a one-way salted hash.
          </p>
        </div>

        {/* Setup Warning if not configured or table missing */}
        {data && (!data.configured || data.tableMissing) && (
          <div className="rounded-xl border border-amber-400/40 bg-amber-950/25 p-5 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
              <ShieldAlert className="w-4 h-4" />
              {!data.configured ? (
                "Supabase Secret Key Not Configured"
              ) : (
                "Database Table Not Created Yet"
              )}
            </div>
            <p className="text-xs text-amber-100/80 leading-relaxed">
              {!data.configured ? (
                <>
                  Set <code className="font-mono text-amber-200">SUPABASE_SECRET_KEY</code> (your
                  modern <code className="font-mono text-amber-200">sb_secret_...</code> key) and{" "}
                  <code className="font-mono text-amber-200">ADMIN_PASSWORD</code> in your local{" "}
                  <code className="font-mono text-amber-200">apps/web/.env.local</code> and Vercel
                  Environment Variables to enable storage and reading.
                </>
              ) : (
                <>
                  Run <code className="font-mono text-amber-200">supabase/visitor_events.sql</code>{" "}
                  once in your Supabase SQL Editor to create the private{" "}
                  <code className="font-mono text-amber-200">visitor_events</code> table with Row
                  Level Security enabled.
                </>
              )}
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-400/40 bg-red-950/35 px-4 py-3 text-xs text-red-200 space-y-1"
          >
            <p>{error}</p>
            {errorMeta && (
              <p className="font-mono text-[11px] text-red-200/75">{errorMeta}</p>
            )}
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#C9A24B]/25 bg-[#07182B] p-5">
            <div className="flex items-center justify-between text-xs text-[#EAE9DF]/65 mb-2">
              <span className="font-mono uppercase tracking-wider">Total Visits</span>
              <Activity className="w-4 h-4 text-[#C9A24B]" />
            </div>
            <p className="font-serif text-3xl text-[#F5EFE8]">
              {loading && !summary ? "—" : (summary?.totalVisits ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-xl border border-[#C9A24B]/25 bg-[#07182B] p-5">
            <div className="flex items-center justify-between text-xs text-[#EAE9DF]/65 mb-2">
              <span className="font-mono uppercase tracking-wider">Est. Unique Visitors</span>
              <Users className="w-4 h-4 text-[#C9A24B]" />
            </div>
            <p className="font-serif text-3xl text-[#F5EFE8]">
              {loading && !summary ? "—" : (summary?.uniqueVisitors ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-xl border border-[#C9A24B]/25 bg-[#07182B] p-5">
            <div className="flex items-center justify-between text-xs text-[#EAE9DF]/65 mb-2">
              <span className="font-mono uppercase tracking-wider">Countries</span>
              <Globe2 className="w-4 h-4 text-[#C9A24B]" />
            </div>
            <p className="font-serif text-3xl text-[#F5EFE8]">
              {loading && !summary ? "—" : (summary?.countriesCount ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-xl border border-[#C9A24B]/25 bg-[#07182B] p-5">
            <div className="flex items-center justify-between text-xs text-[#EAE9DF]/65 mb-2">
              <span className="font-mono uppercase tracking-wider">Top City</span>
              <MapPin className="w-4 h-4 text-[#C9A24B]" />
            </div>
            <p className="font-serif text-2xl sm:text-3xl text-[#F5EFE8] truncate">
              {loading && !summary ? "—" : summary?.topCity || "No data"}
            </p>
          </div>
        </section>

        {/* Breakdowns */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <BreakdownCard
            title="Top Cities (Approx.)"
            icon={<MapPin className="w-4 h-4 text-[#C9A24B]" />}
            entries={summary?.topCities ?? []}
            max={maxCity}
            emptyText="No city data recorded in this range."
          />

          <BreakdownCard
            title="Top Countries"
            icon={<Globe2 className="w-4 h-4 text-[#C9A24B]" />}
            entries={summary?.topCountries ?? []}
            max={maxCountry}
            emptyText="No country data recorded in this range."
          />

          <BreakdownCard
            title="Referrer / Source"
            icon={<Link2 className="w-4 h-4 text-[#C9A24B]" />}
            entries={summary?.referrers ?? []}
            max={maxRef}
            emptyText="No referrers recorded in this range."
          />

          <BreakdownCard
            title="Device Breakdown"
            icon={<Laptop className="w-4 h-4 text-[#C9A24B]" />}
            entries={summary?.devices ?? []}
            max={maxDevice}
            emptyText="No device data recorded in this range."
          />
        </section>

        {/* Recent Visitor Activity */}
        <section className="rounded-xl border border-[#C9A24B]/25 bg-[#07182B] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#EAE9DF]/10 flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#F5EFE8]">Recent Visitor Activity</h2>
            <span className="text-[11px] font-mono text-[#C9A24B]">
              Latest {data?.recent.length ?? 0} visits
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#020B18]/70 text-[#EAE9DF]/60 font-mono uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-5 py-3">Time</th>
                  <th className="px-5 py-3">Approx. Location</th>
                  <th className="px-5 py-3">Path</th>
                  <th className="px-5 py-3">Source</th>
                  <th className="px-5 py-3">Device</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE9DF]/10">
                {(data?.recent ?? []).length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-8 text-center text-[#EAE9DF]/55 font-sans"
                    >
                      {loading ? "Loading visitor activity…" : "No visits recorded yet."}
                    </td>
                  </tr>
                ) : (
                  (data?.recent ?? []).map((row) => (
                    <tr key={row.id} className="hover:bg-[#EAE9DF]/[0.03] transition-colors">
                      <td className="px-5 py-3 font-mono text-[#EAE9DF]/80 whitespace-nowrap">
                        {formatDate(row.visitedAt)}
                      </td>
                      <td className="px-5 py-3 text-[#F5EFE8]">
                        {formatLocation(row.city, row.region, row.country)}
                      </td>
                      <td className="px-5 py-3 font-mono text-[#C9A24B] whitespace-nowrap">
                        {row.path}
                      </td>
                      <td className="px-5 py-3 text-[#EAE9DF]/80 whitespace-nowrap">
                        {row.referrerHost}
                      </td>
                      <td className="px-5 py-3 text-[#EAE9DF]/75 whitespace-nowrap">
                        <span className="capitalize">{row.deviceType}</span>
                        {row.browser ? ` · ${row.browser}` : ""}
                        {row.os ? ` / ${row.os}` : ""}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

function BreakdownCard({
  title,
  icon,
  entries,
  max,
  emptyText,
}: {
  title: string;
  icon: React.ReactNode;
  entries: CountEntry[];
  max: number;
  emptyText: string;
}) {
  return (
    <div className="rounded-xl border border-[#C9A24B]/25 bg-[#07182B] p-5">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h2 className="font-serif text-lg text-[#F5EFE8]">{title}</h2>
      </div>

      {entries.length === 0 ? (
        <p className="text-xs text-[#EAE9DF]/55 py-4">{emptyText}</p>
      ) : (
        <div className="space-y-3">
          {entries.map((entry, idx) => {
            const pct = Math.max(4, Math.round((entry.count / max) * 100));
            return (
              <div key={`${entry.label}-${entry.sublabel ?? ""}-${idx}`} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <div className="min-w-0 truncate">
                    <span className="text-[#F5EFE8] font-medium">{entry.label}</span>
                    {entry.sublabel && (
                      <span className="text-[#EAE9DF]/50 ml-1.5 text-[11px]">
                        {entry.sublabel}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[#C9A24B] shrink-0">{entry.count}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#020B18] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#C9A24B]/80"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
