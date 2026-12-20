import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface SupabaseAdminDiagnostics {
  hasUrl: boolean;
  urlSource: "SUPABASE_URL" | "NEXT_PUBLIC_SUPABASE_URL" | null;
  hasSecretKey: boolean;
  keySource: "SUPABASE_SECRET_KEY" | null;
  keyFormat: "sb_secret" | "non_sb_secret" | "missing";
}

function cleanEnv(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']|["']$/g, "");
}

function resolveEnv() {
  const srvUrl = cleanEnv(process.env.SUPABASE_URL);
  const pubUrl = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const url = srvUrl || pubUrl;
  const urlSource: SupabaseAdminDiagnostics["urlSource"] = srvUrl
    ? "SUPABASE_URL"
    : pubUrl
      ? "NEXT_PUBLIC_SUPABASE_URL"
      : null;

  // Strictly use the modern server-only Supabase secret key (`sb_secret_...`).
  // Never fall back to legacy `service_role` JWT keys.
  const secretKey = cleanEnv(process.env.SUPABASE_SECRET_KEY);

  const validUrl =
    Boolean(url) &&
    !url.includes("placeholder.supabase.co") &&
    /^https?:\/\//i.test(url);

  let keyFormat: SupabaseAdminDiagnostics["keyFormat"] = "missing";
  if (secretKey) {
    keyFormat = secretKey.startsWith("sb_secret_")
      ? "sb_secret"
      : "non_sb_secret";
  }

  return {
    url: validUrl ? url : "",
    secretKey,
    diagnostics: {
      hasUrl: validUrl,
      urlSource: validUrl ? urlSource : null,
      hasSecretKey: Boolean(secretKey),
      keySource: secretKey ? "SUPABASE_SECRET_KEY" : null,
      keyFormat,
    } satisfies SupabaseAdminDiagnostics,
  };
}

/**
 * Custom fetch wrapper for `@supabase/supabase-js@2.119.2`.
 * Ensures modern `sb_secret_` API keys are sent via the `apikey` header only
 * and are NOT sent as `Authorization: Bearer sb_secret_...` on PostgREST calls
 * (working around `this.rest` omitting `{ omitApiKeyAsBearer: true }` in v2.119.2).
 */
function createSecretKeyFetch(secretKey: string): typeof fetch {
  return async (input, init) => {
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined)
    );
    headers.set("apikey", secretKey);

    const auth = headers.get("Authorization");
    if (auth && auth === `Bearer ${secretKey}`) {
      headers.delete("Authorization");
    }

    return fetch(input, { ...init, headers });
  };
}

/**
 * Returns non-secret metadata about the active server-only Supabase configuration.
 * Safe to log server-side or display in the authenticated admin dashboard.
 */
export function getSupabaseAdminDiagnostics(): SupabaseAdminDiagnostics {
  return resolveEnv().diagnostics;
}

/**
 * Server-only Supabase admin client authenticated with `SUPABASE_SECRET_KEY`.
 * Never import this module into client components.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const { url, secretKey } = resolveEnv();
  if (!url || !secretKey || !secretKey.startsWith("sb_secret_")) {
    return null;
  }

  return createClient(url, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: {
      fetch: createSecretKeyFetch(secretKey),
    },
  });
}
