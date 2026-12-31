import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { ProtocolSection } from "@/components/home/ProtocolSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WorkSection } from "@/components/home/WorkSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ConversionSection } from "@/components/home/ConversionSection";
import { FounderBlock } from "@/components/FounderBlock";
import { ScrollTriggerRefresh } from "@/components/ui/motion";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "SIRA AI Studio | Automation & Computer Vision, Charlotte",
  description:
    "SIRA is an independent AI and software studio in Charlotte, NC. We build custom AI, computer vision and automation, plus small business websites.",
  path: "/",
  absoluteTitle: true,
});

// The "Selected work" section reads published case studies from Convex.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div>
      <ScrollTriggerRefresh />
      <HeroSection />
      <FeaturesSection />
      <ProtocolSection />
      <PillarsSection />
      <ServicesSection />
      <WorkSection />
      <TestimonialsSection />
      <div className="px-[var(--grid-margin)]">
        <FounderBlock id="about" />
      </div>
      <FaqSection />
      <CtaBanner />
      <ConversionSection />
    </div>
  );
}
