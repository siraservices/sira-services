import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_URL, breadcrumbJsonLd, buildMetadata, itemListJsonLd } from "@/lib/seo";
import {
  families,
  getPlannedByFamily,
  getServicesByFamily,
  plannedOffers,
  services,
} from "@/lib/services";
import { JsonLd } from "@/components/JsonLd";
import { FounderBlock } from "@/components/FounderBlock";
import { FaqSection } from "@/components/home/FaqSection";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Arrow, CtaButton } from "@/components/ui/cta-button";
import { FamilySwitcher } from "./FamilySwitcher";

export const metadata: Metadata = buildMetadata({
  title: "AI Services: Audits, Agents & Automation | SIRA AI Studio",
  description:
    "SIRA AI Studio in Charlotte, NC offers AI audits, managed AI agents, custom models, computer vision, process automation and small business websites.",
  path: "/services",
  absoluteTitle: true,
});

const FAQ = [
  {
    q: "What do I get from an AI audit?",
    a: "A ranked list of where AI will save or earn the most in your business, with risks and next steps.",
  },
  {
    q: "Can SIRA automate work in the tools we already use?",
    a: "Yes. AI can handle documents, email and repetitive back-office work inside them.",
  },
  {
    q: "Does SIRA build websites?",
    a: "Yes, for small businesses, on Shopify, WordPress or custom Next.js, with a monthly care plan.",
  },
];

const PROCESS = [
  { step: "01", title: "Discovery", desc: "A 30-minute call and a written read on fit, scope and price." },
  { step: "02", title: "Strategy", desc: "The approach, timeline, and the numbers that define success." },
  { step: "03", title: "Build", desc: "A first milestone on your real data, with weekly updates." },
  { step: "04", title: "Deploy", desc: "Shipped, monitored, documented, and handed over." },
];

export default function ServicesPage() {
  const summary = `${services.length} open · ${plannedOffers.length} planned`;

  return (
    <div>
      <JsonLd
        data={itemListJsonLd(
          "SIRA services",
          services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      {/* Hero */}
      <section className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 lg:pt-40">
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-x-[var(--grid-gutter)]">
          <SectionHeading
            as="h1"
            size="lg"
            eyebrow="Services"
            title="Every way SIRA puts AI"
            flourish="to work in your business"
            // "Nine" is the number of open offers in lib/services; update it when one opens or closes.
            description="SIRA is an independent AI and software studio in Charlotte, NC, working with clients worldwide. Nine services are open now, from AI audits and managed agents to computer vision, process automation and websites. Every project starts with a free 30-minute call."
          />
          <div data-reveal className="shrink-0">
            <CtaButton href={BOOKING_URL} external label="Book a free call" />
          </div>
        </Reveal>
      </section>

      {/* Families */}
      <FamilySwitcher
        tabs={families.map(({ slug, number, title }) => ({ slug, number, title }))}
        summary={summary}
      />

      {families.map((family) => {
        const open = getServicesByFamily(family.slug);
        const planned = getPlannedByFamily(family.slug);
        return (
          <section
            key={family.slug}
            id={family.slug}
            aria-labelledby={`${family.slug}-title`}
            className="section-pad scroll-mt-28 border-b border-divider"
          >
            <Reveal
              className="grid gap-x-[var(--grid-gutter)] gap-y-10 lg:grid-cols-12"
              stagger={0.06}
            >
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-40">
                  <p data-reveal aria-hidden="true" className="label label-sq text-ink">
                    {family.number}
                  </p>
                  <h2 data-reveal id={`${family.slug}-title`} className="h3 mt-5 text-ink">
                    {family.title}
                  </h2>
                  <p data-reveal className="mt-5 max-w-sm text-muted">
                    {family.description}
                  </p>
                </div>
              </div>

              <ul className="border-t border-divider lg:col-span-8">
                {open.map((offer) => (
                  <li key={offer.slug} data-reveal className="border-b border-divider">
                    <Link
                      href={`/services/${offer.slug}`}
                      className="cta group grid items-baseline gap-x-[var(--grid-gutter)] gap-y-2 py-6 text-ink transition-colors duration-[400ms] ease-site hover:text-primary sm:grid-cols-12 lg:py-8"
                    >
                      <h3 className="h4 sm:col-span-5">{offer.title}</h3>
                      <span className="p-s text-muted sm:col-span-5">{offer.shortDescription}</span>
                      <span className="flex items-center gap-3 sm:col-span-2 sm:justify-end">
                        <span className="label">Open</span>
                        <Arrow />
                      </span>
                    </Link>
                  </li>
                ))}
                {planned.map((offer) => (
                  <li
                    key={offer.title}
                    data-reveal
                    className="grid items-baseline gap-x-[var(--grid-gutter)] gap-y-2 border-b border-divider py-6 sm:grid-cols-12"
                  >
                    <h3 className="h6 text-muted sm:col-span-5">{offer.title}</h3>
                    <p className="p-s text-muted sm:col-span-5">{offer.description}</p>
                    <p className="label text-text-muted sm:col-span-2 sm:text-right">Planned 2027</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        );
      })}

      {/* Process */}
      <section className="section-pad">
        <Reveal>
          <SectionHeading
            eyebrow="How it runs"
            title="Four steps."
            flourish="Same for every project"
          />
          <div className="rule mt-14" aria-hidden="true" />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((phase, i) => (
              <li
                key={phase.step}
                data-reveal
                className={[
                  "border-dashed border-divider py-8 sm:pr-6",
                  i > 0 && "max-sm:border-t",
                  i > 1 && "sm:max-lg:border-t",
                  i % 2 === 1 && "sm:border-l sm:pl-6",
                  i === 2 && "lg:border-l lg:pl-6",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <p className="label text-text-muted">{phase.step}</p>
                <h3 className="h5 mt-6 text-ink">{phase.title}</h3>
                <p className="mt-3 text-muted">{phase.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <div className="px-[var(--grid-margin)]">
        <FounderBlock />
      </div>

      <FaqSection faqs={FAQ} />

      {/* CTA */}
      <section className="bg-deep px-[var(--grid-margin)] pb-[var(--section-y)] pt-[clamp(6rem,9vw+3.9rem,12rem)] text-white">
        <Reveal className="flex flex-col gap-y-10 lg:flex-row lg:items-end lg:gap-x-[var(--grid-gutter)]">
          <div className="lg:w-2/3">
            <h2 data-reveal className="h1">
              Not sure which one fits? Start with a call
            </h2>
          </div>
          <div
            data-reveal
            className="border-t border-dashed border-[color:var(--clr-border)] pt-8 lg:w-1/3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-16"
          >
            <p className="max-w-sm text-white/65">
              Thirty minutes, free. You leave with a written read on fit, scope and price.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CtaButton href={BOOKING_URL} external label="Book a free call" />
              <CtaButton href="/contact" label="Send a message" variant="outline" />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
