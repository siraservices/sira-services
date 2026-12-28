"use client";

import { usePathname } from "next/navigation";

/**
 * The site-wide chat assistant (Instantly). Left off /text, where the
 * HighLevel text sign-up box has to be the only form that asks for a phone
 * number (A2P 10DLC registration).
 */
export function SiteChat() {
  const pathname = usePathname();
  if (pathname === "/text") return null;
  return (
    <script
      async
      src="https://webchat.instantly.ai/widget/loader.js"
      data-widget-id="wc_7hj3Ygwo4QNnrs4Mib79ws"
    />
  );
}
