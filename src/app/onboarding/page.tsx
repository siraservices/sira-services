import type { Metadata } from "next";
import { OnboardingForm } from "./OnboardingForm";
import { buildMetadata } from "@/lib/seo";

// Client intake for the missed-call text-back service. Shared by link with new
// clients only: kept out of the nav, the sitemap and search results.
export const metadata: Metadata = {
  ...buildMetadata({
    title: "Text-Back Setup Form",
    description:
      "Send SIRA the business details we need to set up your missed-call text-back line.",
    path: "/onboarding",
  }),
  robots: { index: false, follow: false },
};

export default function OnboardingPage() {
  return <OnboardingForm />;
}
