import Link from "next/link";
import { FOUNDER_NAME } from "@/lib/seo";
import { Reveal } from "@/components/ui/motion";
import { CtaButton } from "@/components/ui/cta-button";

const FACTS = [
  { label: "Licence", value: "Professional Engineer" },
  { label: "Based in", value: "Charlotte, NC · remote worldwide" },
  { label: "Languages", value: "English and Spanish" },
  { label: "Company", value: "Aira Development LLC" },
];

/**
 * Who is behind SIRA. Replaces the old /about page: `/about` redirects to
 * `/services#founder`, and the founder `@id` in lib/seo points at this anchor,
 * so keep the `id` in sync with both.
 */
export function FounderBlock({ id = "founder" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-divider py-[var(--section-y)]">
      <Reveal className="grid gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p data-reveal className="label label-sq text-ink">Who you work with</p>
          <h2 data-reveal className="h2 mt-5 text-ink">
            {FOUNDER_NAME}, the engineer behind SIRA.
          </h2>
          <p data-reveal className="p-l mt-6 max-w-2xl text-muted">
            A mechanical engineer turned AI practitioner, with a background in healthcare HVAC
            systems. That means thinking in systems, constraints and practical implementation, and
            understanding the sensors, processes and operations that AI has to fit into.
          </p>
          <p data-reveal className="h6 mt-6 max-w-2xl border-l border-divider pl-4 text-ink">
            &ldquo;Clear objectives, fast validation, systems that run in production.&rdquo;
          </p>
          <div data-reveal className="mt-8">
            <CtaButton href="/case-studies" label="See the work" variant="text" />
          </div>
        </div>
        <dl data-reveal className="self-end border-b border-divider lg:col-span-4 lg:col-start-9">
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="flex items-baseline justify-between gap-6 border-t border-divider py-4"
            >
              <dt className="label shrink-0 text-text-muted">{fact.label}</dt>
              <dd className="text-right text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
