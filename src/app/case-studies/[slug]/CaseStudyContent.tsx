"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import Link from "next/link";
import type { Doc } from "../../../../convex/_generated/dataModel";
import { BOOKING_URL } from "@/lib/seo";
import { Arrow, CtaButton } from "@/components/ui/cta-button";

const shell = "px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40";
const backLink =
  "label inline-flex items-center gap-2 text-text-muted transition-colors duration-[400ms] ease-site hover:text-primary";
const metaRow = "flex items-baseline justify-between gap-6 border-t border-divider py-4";

export function CaseStudyContent({
  slug,
  initialCaseStudy,
}: {
  slug: string;
  /** Server-fetched case study so the content is in the initial HTML. */
  initialCaseStudy?: Doc<"caseStudies"> | null;
}) {
  const live = useQuery(api.caseStudies.getBySlug, { slug });
  const cs = live === undefined ? initialCaseStudy : live;

  if (cs === undefined) {
    return (
      <div className={`min-h-screen ${shell}`}>
        <div className="max-w-4xl animate-pulse">
          <div className="h-3 w-32 rounded bg-divider/40" />
          <div className="mt-10 h-3 w-40 rounded bg-divider/40" />
          <div className="mt-6 h-14 w-3/4 rounded bg-divider/40" />
          <div className="mt-12 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded bg-divider/40" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (cs === null) {
    return (
      <div className={`min-h-screen ${shell}`}>
        <div className="max-w-2xl">
          <h1 className="h2 text-ink">Case Study Not Found</h1>
          <p className="p-l mt-6 text-muted">
            The case study you are looking for does not exist or has been removed.
          </p>
          <Link href="/case-studies" className={`${backLink} mt-8`}>
            <Arrow className="h-2.5 w-2.5 rotate-180" />
            Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  const sections: [string, string][] = [
    ["The Challenge", cs.challenge],
    ["Our Solution", cs.solution],
    ["Results", cs.results],
  ];

  return (
    <article>
      <div className={shell}>
        <Link href="/case-studies" className={backLink}>
          <Arrow className="h-2.5 w-2.5 rotate-180" />
          Back to Case Studies
        </Link>

        {/* Header */}
        <header className="mt-10 max-w-5xl">
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {cs.tags.map((tag: string, i: number) => (
              <span key={tag} className={i === 0 ? "label label-sq text-ink" : "label text-text-muted"}>
                {tag}
              </span>
            ))}
          </p>
          <h1 className="h1 mt-6 text-ink">{cs.title}</h1>
        </header>

        {/* Cover image */}
        {cs.imageUrl && (
          <figure className="mt-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cs.imageUrl}
              alt={`${cs.title} — ${cs.client}`}
              className="aspect-[16/10] w-full rounded object-cover"
            />
          </figure>
        )}

        <div className="mt-12 grid gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          {/* Meta */}
          <div className="lg:col-span-3">
            <div className="border-b border-divider">
              <div className={metaRow}>
                <span className="label text-text-muted">Client</span>
                <span className="text-right text-ink">{cs.client}</span>
              </div>
              {cs.liveUrl && (
                <div className={metaRow}>
                  <span className="label text-text-muted">Live</span>
                  <CtaButton
                    href={cs.liveUrl}
                    external
                    label="Visit live site"
                    variant="text"
                    className="!py-0"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="lg:col-span-8 lg:col-start-5">
            <p className="h4 max-w-[46rem] text-ink">{cs.description}</p>

            <div className="mt-14 max-w-[46rem]">
              {sections.map(([heading, body]) => (
                <section key={heading} className="border-t border-divider py-8">
                  <h2 className="label label-sq text-ink">{heading}</h2>
                  <p className="p-l mt-5 text-muted">{body}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <aside className="border-t border-divider px-[var(--grid-margin)] pb-[var(--section-y)] pt-[clamp(6rem,9vw+3.9rem,12rem)]">
        <div className="flex flex-col gap-y-10 lg:flex-row lg:items-end lg:gap-x-[var(--grid-gutter)]">
          <div className="lg:w-2/3">
            <p className="h1 text-ink">Have a similar problem?</p>
          </div>
          <div className="border-t border-dashed border-divider pt-8 lg:w-1/3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-16">
            <p className="max-w-sm text-muted">
              Talk it through on a free 30-minute call, or send a short note first.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CtaButton href={BOOKING_URL} external label="Book a free call" />
              <CtaButton href="/contact" label="Send a message" variant="outline" />
            </div>
          </div>
        </div>
      </aside>
    </article>
  );
}
