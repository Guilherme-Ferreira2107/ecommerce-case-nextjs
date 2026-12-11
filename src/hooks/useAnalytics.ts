"use client";

import { useCallback } from "react";
import { track } from "@/lib/analytics/track";
import type { AnalyticsEvent } from "@/lib/analytics/events";

/**
 * Único ponto de client components para disparar eventos de analytics —
 * `lib/analytics` nunca é chamado direto de `components/` (ver docs/decisions.md item 2).
 */
export function useAnalytics() {
  return useCallback((event: AnalyticsEvent) => track(event), []);
}
