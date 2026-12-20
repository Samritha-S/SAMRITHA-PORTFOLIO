import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "portfolio_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function getAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD || process.env.STUDIO_PASSWORD || "").trim();
}

function getSessionSecret(): string {
  return (process.env.ADMIN_SESSION_SECRET || getAdminPassword()).trim();
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

export function verifyAdminPassword(input: string): boolean {
  const expected = getAdminPassword();
  if (!expected || !input) return false;
  return timingSafeEqual(sha256(input), sha256(expected));
}

export function createAdminSessionToken(): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("ADMIN_PASSWORD or ADMIN_SESSION_SECRET is not configured.");
  }
  const expiresAt = Date.now() + ADMIN_SESSION_TTL_SECONDS * 1000;
  const payload = String(expiresAt);
  const sig = createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return false;

  const payload = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  if (!/^\d+$/.test(payload) || !providedSig) return false;

  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;

  const expectedSig = createHmac("sha256", secret).update(payload).digest("hex");
  if (providedSig.length !== expectedSig.length) return false;

  return timingSafeEqual(Buffer.from(providedSig, "utf8"), Buffer.from(expectedSig, "utf8"));
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
