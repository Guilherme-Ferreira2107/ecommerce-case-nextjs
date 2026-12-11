import type { AnalyticsEvent } from "./events";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Pushes an e-commerce event to window.dataLayer (GTM/GA4-compatible).
 * Swapping the real analytics provider only touches this file.
 */
export function track(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: event.name, ...event });

  if (process.env.NODE_ENV !== "production") {
    console.debug("[analytics]", event.name, event);
  }
}
