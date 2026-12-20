"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Lightweight silent beacon that records one anonymous visit per route per browser tab session.
 * Never affects UI rendering or Unfiltered / Tech view toggling.
 */
export function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const storageKey = `portfolio_visit_tracked_${pathname}`;
    try {
      if (sessionStorage.getItem(storageKey)) return;
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // Proceed even if sessionStorage is unavailable (e.g. strict privacy modes)
    }

    const payload = JSON.stringify({
      path: pathname,
      referrer: typeof document !== "undefined" ? document.referrer || "" : "",
    });

    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Silent fail — never interrupt the visitor experience
    });
  }, [pathname]);

  return null;
}
