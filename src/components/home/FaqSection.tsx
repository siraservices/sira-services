import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqJsonLd } from "@/lib/seo";

const HOME_FAQ = [
  {
    q: "What does SIRA do?",
    a: "We build custom AI models, process automation, managed AI agents and small business websites, and we run AI audits.",
  },
  {
    q: "Where is SIRA based?",
    a: "Charlotte, NC. We work remotely with clients worldwide, in English and Spanish.",
  },
  {
    q: "How does a project start?",
    a: "With a free 30-minute call. You get an honest go or no-go, plus scope and pricing for a first milestone.",
  },
];

/** Short FAQ with matching FAQPage markup. Shows the home page questions unless given others. */
export function FaqSection({ faqs = HOME_FAQ }: { faqs?: { q: string; a: string }[] }) {
  return (
    <section className="section-pad border-t border-divider">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="grid gap-x-[var(--grid-gutter)] gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        </Reveal>
        <Reveal className="border-b border-divider lg:col-span-7 lg:col-start-6" stagger={0.05}>
          {faqs.map((f) => (
            <details key={f.q} data-reveal className="group border-t border-divider py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-ink transition-colors duration-[400ms] ease-site hover:text-primary [&::-webkit-details-marker]:hidden">
                <h3 className="h6">{f.q}</h3>
                <span
                  className="h6 transition-transform duration-[400ms] ease-site group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
