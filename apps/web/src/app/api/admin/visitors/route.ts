import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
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

export async function GET(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      {
        configured: false,
        tableMissing: false,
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

  const { data, error } = await query;

  if (error) {
    const msg = (error.message || "").toLowerCase();
    const isMissingTable =
      error.code === "42P01" ||
      error.code === "PGRST205" ||
      msg.includes("does not exist") ||
      msg.includes("could not find the table");

    return NextResponse.json(
      {
        configured: true,
        tableMissing: isMissingTable,
        error: isMissingTable
          ? "The visitor_events table has not been created yet."
          : "Could not load visitor analytics.",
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
}
