import Image from "next/image";
import { QualificationIntake } from "@/components/home/QualificationIntake";
import { CtaButton } from "@/components/ui/cta-button";
import { BOOKING_URL } from "@/lib/seo";

const TAGS = ["AI systems", "Computer vision", "Workflow automation", "Websites"];

/**
 * Page header, media-right: the headline runs wide across the top, the lede
 * and actions sit bottom-left and a real project visual sits bottom-right.
 */
export function HeroSection() {
  return (
    <section className="flex min-h-[100svh] flex-col justify-end bg-paper px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 text-ink">
      <p className="label label-sq text-ink">Independent AI &amp; software studio · Charlotte, NC</p>
      <h1 className="h0 mt-6 max-w-[1800px] lg:pr-[16%]">AI that works past the demo.</h1>

      <div className="mt-10 grid items-end gap-x-[var(--grid-gutter)] gap-y-10 lg:mt-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="p-l text-muted">
            SIRA builds practical AI, computer vision, and automation around
            the way your team already works — then gets it into production.
            We also make clear, capable websites for small businesses.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaButton href={BOOKING_URL} external label="Talk through a project" />
            <QualificationIntake variant="secondary" buttonText="Check project fit" />
          </div>
          <ul className="label mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-divider pt-5 text-text-muted">
            {TAGS.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <figure className="lg:col-span-7 lg:col-start-6">
          <div className="overflow-hidden rounded bg-ink">
            <Image
              src="/images/case-studies/real-time-poker-computer-vision.jpg"
              alt="A real-time computer vision system reading a live poker table, with measured frame rate and latency"
              width={1600}
              height={900}
              priority
              className="block h-auto w-full"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
          <figcaption className="label mt-3 flex items-center justify-between gap-4 text-text-muted">
            <span>Computer vision · Real-time capture</span>
            <span>67 FPS · 14 ms latency</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
