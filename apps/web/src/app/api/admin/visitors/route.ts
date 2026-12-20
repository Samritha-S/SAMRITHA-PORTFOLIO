import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getSupabaseAdmin,
  getSupabaseAdminDiagnostics,
} from "@/lib/supabase-admin";
import {
  aggregateVisitorStats,
  type VisitorEventRow,
} from "@/lib/visitor-analytics";

export const dynamic = "force-dynamic";

const RANGE_MS: Record<string, number> = {
  "24h": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
};

function classifySupabaseError(code: string | undefined, message: string): string {
  const lower = message.toLowerCase();
  if (
    lower.includes("invalid api key") ||
    lower.includes("jwt") ||
    lower.includes("unauthorized") ||
    code === "PGRST301"
  ) {
    return "Supabase rejected SUPABASE_SECRET_KEY (invalid key or mismatched project). Verify it is the active sb_secret_ key for this Supabase project.";
  }
  if (code === "42501" || lower.includes("permission denied")) {
    return "Supabase denied access to public.visitor_events. Confirm SUPABASE_SECRET_KEY is a valid sb_secret_ secret key (not a publishable key).";
  }
  if (lower.includes("fetch failed") || lower.includes("enotfound") || lower.includes("econnrefused")) {
    return "Could not reach Supabase host. Verify SUPABASE_URL / NEXT_PUBLIC_SUPABASE_URL in Vercel.";
  }
  return `Could not load visitor analytics (${code || "db_error"}). Check Vercel function logs for details.`;
}

export async function GET(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const diagnostics = getSupabaseAdminDiagnostics();
  const admin = getSupabaseAdmin();
  if (!admin) {
    console.error("[admin/visitors] Supabase admin client not configured:", diagnostics);
    return NextResponse.json(
      {
        configured: false,
        tableMissing: false,
        diagnostics,
        summary: aggregateVisitorStats([]),
        recent: [],
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const range = req.nextUrl.searchParams.get("range") || "30d";
  let query = admin
    .from("visitor_events")
    .select(
      "id, visited_at, path, city, region, country, referrer, referrer_host, device_type, browser, os, user_agent, visitor_hash"
    )
    .order("visited_at", { ascending: false })
    .limit(5000);

  if (range in RANGE_MS) {
    const since = new Date(Date.now() - RANGE_MS[range]).toISOString();
    query = query.gte("visited_at", since);
  }

  try {
    const { data, error } = await query;

    if (error) {
      const message = error.message || "";
      const lower = message.toLowerCase();
      const isMissingTable =
        error.code === "42P01" ||
        error.code === "PGRST205" ||
        lower.includes("does not exist") ||
        lower.includes("could not find the table");

      console.error("[admin/visitors] Supabase query failed:", {
        code: error.code,
        message,
        hint: error.hint,
        diagnostics,
      });

      return NextResponse.json(
        {
          configured: true,
          tableMissing: isMissingTable,
          errorCode: error.code || "db_error",
          diagnostics,
          error: isMissingTable
            ? "The visitor_events table has not been created yet."
            : classifySupabaseError(error.code, message),
          summary: aggregateVisitorStats([]),
          recent: [],
        },
        {
          status: isMissingTable ? 200 : 500,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    const rows = (Array.isArray(data) ? data : []) as VisitorEventRow[];
    const summary = aggregateVisitorStats(rows);
    const recent = rows.slice(0, 50).map((r) => ({
      id: r.id,
      visitedAt: r.visited_at,
      path: r.path,
      city: r.city,
      region: r.region,
      country: r.country,
      referrerHost: r.referrer_host || "Direct",
      referrer: r.referrer,
      deviceType: r.device_type,
      browser: r.browser,
      os: r.os,
    }));

    return NextResponse.json(
      {
        configured: true,
        tableMissing: false,
        range,
        summary,
        recent,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown exception";
    console.error("[admin/visitors] Unexpected Supabase error:", {
      message,
      diagnostics,
    });

    return NextResponse.json(
      {
        configured: true,
        tableMissing: false,
        errorCode: "unexpected_error",
        diagnostics,
        error: classifySupabaseError(undefined, message),
        summary: aggregateVisitorStats([]),
        recent: [],
      },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
