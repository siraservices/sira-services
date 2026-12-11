/**
 * OpenAI (ChatGPT Ads) Measurement Pixel helpers.
 * The base code is loaded by <OpenAIPixel /> in the root layout when
 * NEXT_PUBLIC_OPENAI_PIXEL_ID is set. Every call here is a no-op otherwise.
 */
type Oaiq = (...args: unknown[]) => void;

function oaiq(): Oaiq | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as { oaiq?: Oaiq }).oaiq;
}

/** Reports a lead (form sign-up) to ChatGPT Ads as the standard lead_created event. */
export function trackOpenAILead() {
  try {
    oaiq()?.("measure", "lead_created", { type: "customer_action" });
  } catch {
    /* tracking must never break a form */
  }
}
