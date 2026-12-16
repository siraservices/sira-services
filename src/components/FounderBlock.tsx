import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUNDER_NAME } from "@/lib/seo";
import { Reveal } from "@/components/ui/motion";
import { btn } from "@/components/ui/section-heading";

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
    <section id={id} className="scroll-mt-28 border-t border-divider py-20 sm:py-28">
      <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p data-reveal className="eyebrow text-primary-dark">╱ Who you work with</p>
          <h2
            data-reveal
            className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-tighter text-ink sm:text-5xl"
          >
            {FOUNDER_NAME},
            <br />
            <span className="font-serif font-medium italic tracking-normal text-primary-dark">
              the engineer behind SIRA.
            </span>
          </h2>
          <p data-reveal className="mt-6 max-w-2xl text-base leading-relaxed text-text-body sm:text-lg">
            A mechanical engineer turned AI practitioner, with a background in healthcare HVAC
            systems. That means thinking in systems, constraints and practical implementation, and
            understanding the sensors, processes and operations that AI has to fit into.
          </p>
          <p data-reveal className="mt-4 max-w-2xl font-serif text-xl italic leading-snug text-ink">
            &ldquo;Clear objectives, fast validation, systems that run in production.&rdquo;
          </p>
          <Link data-reveal href="/case-studies" className={`${btn.link} mt-7`}>
            See the work
            <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
          </Link>
        </div>
        <dl data-reveal className="divide-y divide-divider border-y border-divider self-start lg:col-span-5">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
              <dt className="eyebrow shrink-0 text-muted">{fact.label}</dt>
              <dd className="text-right font-display text-sm font-semibold text-ink sm:text-base">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
