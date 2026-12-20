import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import {
  computeVisitorHash,
  normalizeReferrer,
  parseUserAgent,
  safeDecodeHeader,
} from "@/lib/visitor-analytics";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: { path?: unknown; referrer?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    // Allow empty body gracefully
  }

  const rawPath = typeof body.path === "string" ? body.path.trim() : "/";
  const cleanPath = rawPath.startsWith("/") ? rawPath.slice(0, 120) : "/";

  if (cleanPath.startsWith("/admin") || cleanPath.startsWith("/api")) {
    return NextResponse.json(
      { ok: true, stored: false, ignored: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const ua = req.headers.get("user-agent");
  const { deviceType, browser, os } = parseUserAgent(ua);
  if (deviceType === "bot") {
    return NextResponse.json(
      { ok: true, stored: false, ignored: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const city = safeDecodeHeader(req.headers.get("x-vercel-ip-city"));
  const region = safeDecodeHeader(req.headers.get("x-vercel-ip-country-region"));
  const country = safeDecodeHeader(req.headers.get("x-vercel-ip-country"), 12);

  const rawReferrer =
    (typeof body.referrer === "string" && body.referrer.trim()) ||
    req.headers.get("referer") ||
    "";
  const selfHost = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const { referrer, referrerHost } = normalizeReferrer(rawReferrer, selfHost);

  // Raw IP is only used inside HMAC-SHA256 to approximate unique visitors and is never stored.
  const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip");
  const visitorHash = computeVisitorHash(ip, ua);

  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { ok: true, stored: false, reason: "not_configured" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const { error } = await admin.from("visitor_events").insert({
      path: cleanPath,
      city,
      region,
      country,
      referrer,
      referrer_host: referrerHost,
      device_type: deviceType,
      browser,
      os,
      user_agent: ua ? ua.slice(0, 300) : null,
      visitor_hash: visitorHash,
    });

    if (error) {
      console.error("[track] Supabase insert failed:", {
        code: error.code,
        message: error.message,
      });
      return NextResponse.json(
        { ok: true, stored: false, reason: "db_error" },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { ok: true, stored: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[track] Unexpected Supabase insert error:", {
      message: err instanceof Error ? err.message : "Unknown exception",
    });
    return NextResponse.json(
      { ok: true, stored: false, reason: "db_error" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}
