import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
import { FamilySwitcher } from "./FamilySwitcher";

export const metadata: Metadata = buildMetadata({
  title: "AI Services: Audits, Agents, Automation & Custom Models",
  description:
    "Engineer-led AI services in five families: AI audits, managed AI agents, custom company models, lead follow-up automation, process automation and websites.",
  path: "/services",
});

const PROCESS = [
  { step: "01", title: "Discovery", desc: "A 30-minute call and a written read on fit, scope and price." },
  { step: "02", title: "Strategy", desc: "The approach, timeline, and the numbers that define success." },
  { step: "03", title: "Build", desc: "A first milestone on your real data, with weekly updates." },
  { step: "04", title: "Deploy", desc: "Shipped, monitored, documented, and handed over." },
];

const container = "mx-auto max-w-7xl px-6 sm:px-10 lg:px-16";

export default function ServicesPage() {
  const summary = `${services.length} open · ${plannedOffers.length} planned`;

  return (
    <div className="pb-24 pt-36 sm:pt-40">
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
      <div className={container}>
        <Reveal className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            as="h1"
            size="lg"
            eyebrow="Services"
            title="Every way SIRA puts AI"
            flourish="to work in your business."
            description={`Engineer-led offers in five families. ${services.length} are open now. The other ${plannedOffers.length} open through 2027 as each one is scoped.`}
            className="lg:col-span-8"
          />
          <div data-reveal className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={btn.primary}>
              Book a free call
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Families */}
      <div className="mt-16 sm:mt-20">
        <FamilySwitcher
          tabs={families.map(({ slug, number, title }) => ({ slug, number, title }))}
          summary={summary}
        />

        <div className={container}>
          {families.map((family) => {
            const open = getServicesByFamily(family.slug);
            const planned = getPlannedByFamily(family.slug);
            return (
              <section
                key={family.slug}
                id={family.slug}
                aria-labelledby={`${family.slug}-title`}
                className="scroll-mt-36 border-b border-divider py-16 sm:py-24"
              >
                <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16" stagger={0.06}>
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-44">
                      <p
                        data-reveal
                        aria-hidden="true"
                        className="font-display text-6xl font-bold tracking-tighter text-primary/25 sm:text-7xl"
                      >
                        {family.number}
                      </p>
                      <h2
                        data-reveal
                        id={`${family.slug}-title`}
                        className="mt-4 font-display text-3xl font-bold tracking-tighter text-ink sm:text-4xl"
                      >
                        {family.title}
                      </h2>
                      <p data-reveal className="mt-4 max-w-sm text-base leading-relaxed text-muted">
                        {family.description}
                      </p>
                    </div>
                  </div>

                  <ul className="border-t border-divider lg:col-span-8">
                    {open.map((offer) => {
                      const Icon = offer.icon;
                      return (
                        <li key={offer.slug} data-reveal className="border-b border-divider">
                          <Link
                            href={`/services/${offer.slug}`}
                            className="group grid gap-x-6 gap-y-2 py-6 transition-colors duration-300 hover:bg-surface sm:grid-cols-12 sm:items-center sm:px-4 sm:py-7"
                          >
                            <span className="flex items-center gap-3 sm:col-span-5">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary/10 text-primary-dark transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                                <Icon className="h-5 w-5" strokeWidth={2.2} />
                              </span>
                              <span className="font-display text-xl font-bold tracking-tight text-ink group-hover:text-primary-dark">
                                {offer.title}
                              </span>
                            </span>
                            <span className="text-sm leading-relaxed text-muted sm:col-span-5">
                              {offer.shortDescription}
                            </span>
                            <span className="flex items-center gap-2 sm:col-span-2 sm:justify-end">
                              <span className="eyebrow text-primary-dark">Open</span>
                              <ArrowRight
                                className="h-4 w-4 text-primary-dark transition-transform duration-300 group-hover:translate-x-1"
                                strokeWidth={2.4}
                              />
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                    {planned.map((offer) => (
                      <li
                        key={offer.title}
                        data-reveal
                        className="grid gap-x-6 gap-y-2 border-b border-divider py-6 sm:grid-cols-12 sm:items-center sm:px-4"
                      >
                        <h3 className="font-display text-lg font-semibold tracking-tight text-ink/60 sm:col-span-5 sm:pl-[52px]">
                          {offer.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted sm:col-span-5">
                          {offer.description}
                        </p>
                        <p className="eyebrow text-muted sm:col-span-2 sm:text-right">Planned 2027</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </section>
            );
          })}
        </div>
      </div>

      <div className={container}>
        {/* Process */}
        <Reveal className="py-20 sm:py-28">
          <SectionHeading
            align="center"
            eyebrow="How it runs"
            title="Four steps."
            flourish="Same for every project."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((phase) => (
              <div key={phase.step} data-reveal className="rounded-3xl border border-divider bg-surface p-6 shadow-soft">
                <p className="font-display text-4xl font-bold tracking-tighter text-primary/30">{phase.step}</p>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{phase.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <FounderBlock />

        {/* CTA */}
        <Reveal className="bg-deep px-6 py-14 text-white sm:px-12 sm:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 data-reveal className="font-display text-3xl font-bold leading-[1.02] tracking-tighter sm:text-5xl">
                Not sure which one fits?
                <br />
                <span className="font-serif font-medium italic tracking-normal text-primary-light">
                  Start with a call.
                </span>
              </h2>
              <p data-reveal className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
                Thirty minutes, free. You leave with a written read on fit, scope and price.
              </p>
            </div>
            <div data-reveal className="flex flex-wrap gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={btn.primary}>
                Book a free call
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </a>
              <Link href="/contact" className={btn.secondaryDark}>
                Send a message
                <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
