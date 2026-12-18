import Link from "next/link";
import { services } from "@/lib/services";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Arrow, CtaButton } from "@/components/ui/cta-button";
import { BOOKING_URL } from "@/lib/seo";

/** Dark linked list: every open offer as one large row, from lib/services. */
export function ServicesSection() {
  return (
    <section id="what-we-build" className="section-pad bg-deep text-white">
      <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          tone="dark"
          eyebrow="What SIRA builds"
          title="From a first prototype"
          flourish="to a system your team runs"
          description={`${services.length} offers open now, one engineer-led team. Pick the one that matches the problem, or book a call and we'll tell you which fits.`}
        />
        <div data-reveal className="shrink-0">
          <CtaButton href="/services" label="See all services" variant="outline" />
        </div>
      </Reveal>

      <Reveal className="mt-14 border-t border-[color:var(--clr-border)]" stagger={0.06}>
        {services.map(({ slug, title, shortDescription, eyebrow }) => (
          <Link
            key={slug}
            data-reveal
            href={`/services/${slug}`}
            className="cta group grid items-baseline gap-x-[var(--grid-gutter)] gap-y-2 border-b border-[color:var(--clr-border)] py-6 transition-colors duration-[400ms] ease-site hover:border-[color:var(--clr-highlight)] hover:text-[color:var(--clr-highlight)] lg:grid-cols-12 lg:py-8"
          >
            <span className="label label-caps text-white/50 lg:col-span-2">{eyebrow}</span>
            <h3 className="h4 lg:col-span-5">{title}</h3>
            <p className="p-s text-white/60 lg:col-span-4">{shortDescription}</p>
            <span className="hidden justify-self-end text-base lg:col-span-1 lg:block">
              <Arrow />
            </span>
          </Link>
        ))}
      </Reveal>

      {/* Closing row: not sure which offer fits. */}
      <Reveal className="mt-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div data-reveal>
          <p className="label label-sq text-white/70">Not sure which</p>
          <p className="h4 mt-4 max-w-2xl">We&apos;ll point you to the right one.</p>
        </div>
        <div data-reveal className="shrink-0">
          <CtaButton href={BOOKING_URL} external label="Book a free 30-minute call" />
        </div>
      </Reveal>
    </section>
  );
}
