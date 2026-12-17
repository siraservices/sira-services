import Link from "next/link";
import { api } from "../../../convex/_generated/api";
import { convexServer } from "@/lib/convexServer";
import type { Doc } from "../../../convex/_generated/dataModel";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaButton } from "@/components/ui/cta-button";

/**
 * Selected work: the newest published case studies, fetched on the server so
 * the cards are in the initial HTML. Shows up to four as image cards.
 */
export async function WorkSection() {
  let studies: Doc<"caseStudies">[] = [];
  try {
    studies = await convexServer.query(api.caseStudies.listPublished);
  } catch {
    studies = [];
  }
  const picks = studies.filter((s) => s.imageUrl).slice(0, 4);
  if (picks.length === 0) return null;

  return (
    <section className="section-pad">
      <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Selected work"
          title="Real results,"
          flourish="real clients."
          description="Computer vision, AI image detection, LLM automation, and the websites we build and maintain, with the numbers from each build."
        />
        <div data-reveal className="shrink-0">
          <CtaButton href="/case-studies" label="All case studies" variant="outline" />
        </div>
      </Reveal>

      <Reveal
        className="mt-14 grid gap-x-[var(--grid-gutter)] gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        stagger={0.1}
      >
        {picks.map((cs) => (
          <Link
            key={cs._id}
            data-reveal
            href={`/case-studies/${cs.slug}`}
            className="group block transition-colors duration-[400ms] ease-site hover:text-primary"
          >
            <div className="aspect-[4/3] overflow-hidden rounded bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cs.imageUrl}
                alt={cs.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[800ms] ease-site group-hover:scale-[1.025]"
              />
            </div>
            {cs.tags[0] && <p className="label label-sq mt-4">{cs.tags[0]}</p>}
            <h3 className="h6 mt-3">{cs.title}</h3>
            <p className="p-s mt-2 text-text-muted">{cs.client}</p>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
