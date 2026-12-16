import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { QualificationIntake } from "@/components/home/QualificationIntake";
import { BOOKING_URL } from "@/lib/seo";

/** A direct, editorial introduction built around a real SIRA project visual. */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-paper px-6 pb-16 pt-32 text-ink sm:px-10 sm:pb-20 sm:pt-40 lg:px-16 lg:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary-dark">Independent AI &amp; software studio · Charlotte, NC</p>
            <h1 className="mt-7 font-display text-[clamp(3.5rem,7.3vw,6.8rem)] font-semibold leading-[0.91] tracking-[-0.065em] text-balance">
              AI that works <span className="text-primary">past the demo.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              SIRA builds practical AI, computer vision, and automation around
              the way your team already works — then gets it into production.
              We also make clear, capable websites for small businesses.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Talk through a project <ArrowUpRight className="h-4 w-4" />
              </a>
              <QualificationIntake variant="secondary" buttonText="Check project fit" />
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-divider pt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted sm:text-[11px]">
              <span>AI systems</span>
              <span>Computer vision</span>
              <span>Workflow automation</span>
              <span>Websites</span>
            </div>
          </div>

          <figure className="relative">
            <div className="overflow-hidden bg-[#171716]">
              <Image
                src="/images/case-studies/real-time-poker-computer-vision.jpg"
                alt="A real-time computer vision system reading a live poker table, with measured frame rate and latency"
                width={1600}
                height={900}
                priority
                className="block h-auto w-full"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.13em] text-muted sm:text-[11px]">
              <span>Computer vision · Real-time capture</span>
              <span>67 FPS · 14 ms latency</span>
            </figcaption>
          </figure>
        </div>

        <a href="#what-we-build" className="mt-16 hidden w-fit items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-primary-dark lg:flex">
          Explore the studio <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
