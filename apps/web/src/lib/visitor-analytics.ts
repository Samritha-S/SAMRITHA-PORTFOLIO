import { createHmac } from "crypto";

export interface VisitorEventRow {
  id: string;
  visited_at: string;
  path: string;
  city: string | null;
  region: string | null;
  country: string | null;
  referrer: string | null;
  referrer_host: string | null;
  device_type: string;
  browser: string | null;
  os: string | null;
  user_agent: string | null;
  visitor_hash: string | null;
}

export interface CountEntry {
  label: string;
  sublabel?: string;
  count: number;
}

export interface VisitorStatsSummary {
  totalVisits: number;
  uniqueVisitors: number;
  countriesCount: number;
  topCity: string | null;
  topCities: CountEntry[];
  topCountries: CountEntry[];
  referrers: CountEntry[];
  devices: CountEntry[];
}

export function safeDecodeHeader(value: string | null, maxLen = 100): string | null {
  if (!value) return null;
  let decoded = value.trim();
  if (!decoded) return null;
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Keep raw trimmed value if malformed URI sequence
  }
  const clean = decoded.replace(/\s+/g, " ").trim().slice(0, maxLen);
  if (!clean || clean.toLowerCase() === "unknown") return null;
  return clean;
}

export function parseUserAgent(ua: string | null): {
  deviceType: "mobile" | "tablet" | "desktop" | "bot" | "unknown";
  browser: string;
  os: string;
} {
  if (!ua || !ua.trim()) {
    return { deviceType: "unknown", browser: "Unknown", os: "Unknown" };
  }

  const s = ua.toLowerCase();

  let deviceType: "mobile" | "tablet" | "desktop" | "bot" | "unknown" = "desktop";
  if (
    /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|linkedinbot|whatsapp|twitterbot|discordbot|preview|lighthouse|headless|uptime|pingdom/.test(
      s
    )
  ) {
    deviceType = "bot";
  } else if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/.test(s)) {
    deviceType = "tablet";
  } else if (
    /mobi|iphone|ipod|android|blackberry|iemobile|opera mini|windows phone/.test(s)
  ) {
    deviceType = "mobile";
  }

  let browser = "Other";
  if (s.includes("edg/")) browser = "Edge";
  else if (s.includes("opr/") || s.includes("opera")) browser = "Opera";
  else if (s.includes("firefox/") || s.includes("fxios")) browser = "Firefox";
  else if (s.includes("crios") || (s.includes("chrome/") && !s.includes("edg/"))) browser = "Chrome";
  else if (s.includes("safari/") && !s.includes("chrome/")) browser = "Safari";
  else if (s.includes("samsungbrowser")) browser = "Samsung Internet";
  else if (s.includes("curl/")) browser = "cURL";

  let os = "Other";
  if (s.includes("iphone") || s.includes("ipad") || s.includes("ipod")) os = "iOS";
  else if (s.includes("android")) os = "Android";
  else if (s.includes("windows")) os = "Windows";
  else if (s.includes("mac os x") || s.includes("macintosh")) os = "macOS";
  else if (s.includes("cros")) os = "ChromeOS";
  else if (s.includes("linux")) os = "Linux";

  return { deviceType, browser, os };
}

export function normalizeReferrer(
  rawReferrer: string | null,
  selfHost: string | null
): { referrer: string | null; referrerHost: string } {
  const trimmed = (rawReferrer || "").trim();
  if (!trimmed) {
    return { referrer: null, referrerHost: "Direct" };
  }

  try {
    const url = new URL(trimmed);
    const refHost = url.hostname.toLowerCase().replace(/^www\./, "");
    const cleanSelfHost = (selfHost || "")
      .toLowerCase()
      .split(":")[0]
      .replace(/^www\./, "");

    if (!refHost || (cleanSelfHost && refHost === cleanSelfHost)) {
      return { referrer: null, referrerHost: "Direct" };
    }

    return {
      referrer: `${url.origin}${url.pathname}`.slice(0, 300),
      referrerHost: refHost.slice(0, 120),
    };
  } catch {
    return { referrer: null, referrerHost: "Direct" };
  }
}

/**
 * Generates an irreversible, salted anonymous visitor identifier so raw IPs are never stored.
 */
export function computeVisitorHash(ip: string | null, ua: string | null): string | null {
  const cleanIp = (ip || "").split(",")[0]?.trim() || "";
  const cleanUa = (ua || "").trim();
  if (!cleanIp && !cleanUa) return null;

  const secret =
    process.env.ANALYTICS_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    process.env.STUDIO_PASSWORD ||
    process.env.SUPABASE_SERVICE_KEY ||
    "local-fallback-analytics-salt";

  return createHmac("sha256", secret)
    .update(`${cleanIp}|${cleanUa}`)
    .digest("hex")
    .slice(0, 16);
}

const regionNames =
  typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;

export function formatCountryName(code: string | null): string {
  if (!code) return "Unknown";
  const upper = code.trim().toUpperCase();
  if (upper.length === 2 && regionNames) {
    try {
      return regionNames.of(upper) || upper;
    } catch {
      return upper;
    }
  }
  return code;
}

export function aggregateVisitorStats(rows: VisitorEventRow[]): VisitorStatsSummary {
  const uniqueHashes = new Set<string>();
  const cityCounts = new Map<string, CountEntry>();
  const countryCounts = new Map<string, CountEntry>();
  const referrerCounts = new Map<string, number>();
  const deviceCounts = new Map<string, number>();

  for (const row of rows) {
    if (row.visitor_hash) {
      uniqueHashes.add(row.visitor_hash);
    }

    const cityLabel = row.city || "Unknown";
    const subParts = [row.region, row.country ? formatCountryName(row.country) : null].filter(
      Boolean
    );
    const cityKey = `${cityLabel}|${subParts.join(", ")}`;
    const existingCity = cityCounts.get(cityKey);
    if (existingCity) {
      existingCity.count += 1;
    } else {
      cityCounts.set(cityKey, {
        label: cityLabel,
        sublabel: subParts.join(", ") || undefined,
        count: 1,
      });
    }

    const countryLabel = formatCountryName(row.country);
    const countryKey = (row.country || "UNKNOWN").toUpperCase();
    const existingCountry = countryCounts.get(countryKey);
    if (existingCountry) {
      existingCountry.count += 1;
    } else {
      countryCounts.set(countryKey, {
        label: countryLabel,
        sublabel: row.country ? row.country.toUpperCase() : undefined,
        count: 1,
      });
    }

    const refLabel = row.referrer_host || "Direct";
    referrerCounts.set(refLabel, (referrerCounts.get(refLabel) || 0) + 1);

    const deviceLabel = row.device_type
      ? row.device_type.charAt(0).toUpperCase() + row.device_type.slice(1)
      : "Unknown";
    deviceCounts.set(deviceLabel, (deviceCounts.get(deviceLabel) || 0) + 1);
  }

  const topCities = Array.from(cityCounts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const topCountries = Array.from(countryCounts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const referrers = Array.from(referrerCounts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const devices = Array.from(deviceCounts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);

  const knownCountries = Array.from(countryCounts.keys()).filter((k) => k !== "UNKNOWN");

  return {
    totalVisits: rows.length,
    uniqueVisitors: uniqueHashes.size || (rows.length > 0 ? 1 : 0),
    countriesCount: knownCountries.length,
    topCity: topCities.find((c) => c.label !== "Unknown")?.label ?? topCities[0]?.label ?? null,
    topCities,
    topCountries,
    referrers,
    devices,
  };
}
