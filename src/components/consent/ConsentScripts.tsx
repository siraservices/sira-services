"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { OpenAIPixel } from "@/components/OpenAIPixel";
import { useConsent } from "./useConsent";

/**
 * Loads Google Analytics and the ChatGPT Ads pixel only after the visitor has
 * accepted each one in the cookie banner. Until then neither script is on the
 * page, so the form helpers that report to them (`sendGAEvent`,
 * `trackOpenAILead`) do nothing.
 */
export function ConsentScripts({ gaId }: { gaId?: string }) {
  const { analytics, ads } = useConsent();
  return (
    <>
      {analytics && gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      {ads ? <OpenAIPixel /> : null}
    </>
  );
}
