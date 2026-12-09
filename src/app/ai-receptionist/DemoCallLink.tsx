"use client";

import type { ReactNode } from "react";
import { track } from "./form-logic";

/** tel: link to the demo line that also sends a "click_demo_call" event to Google if a tag is on the page. */
export function DemoCallLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} onClick={() => track("click_demo_call", { page: "ai_receptionist" })}>
      {children}
    </a>
  );
}
