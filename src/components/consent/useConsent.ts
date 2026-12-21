"use client";

import { useMemo, useSyncExternalStore } from "react";
import { CONSENT_EVENT, effectiveConsent, gpcOn, readRaw, type EffectiveConsent } from "@/lib/consent";

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener("storage", onChange); // a choice made in another tab
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const noSubscription = () => () => {};

/**
 * The visitor's current cookie choice. On the server and during hydration
 * `ready` is false and everything is off, so no tracker is ever part of the
 * server-rendered page.
 */
export function useConsent(): EffectiveConsent & { ready: boolean } {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const ready = useSyncExternalStore(noSubscription, () => true, () => false);
  return useMemo(() => {
    if (!ready) return { ready, analytics: false, ads: false, needsAnswer: false };
    return { ready, ...effectiveConsent(raw, { gpc: gpcOn(), now: Date.now() }) };
  }, [raw, ready]);
}
