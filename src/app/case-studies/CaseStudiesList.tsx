"use client";

import { useMemo, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";
import type { Doc } from "../../../convex/_generated/dataModel";
import { Arrow } from "@/components/ui/cta-button";

/** Case studies tagged "website" are web build/maintenance work; the rest are AI/ML. */
const WEBSITE_TAG = "website";

type Filter = "all" | "ai" | "website";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & computer vision" },
  { id: "website", label: "Websites" },
];

function isWebsite(cs: Doc<"caseStudies">) {
  return cs.tags.some((t) => t.toLowerCase() === WEBSITE_TAG);
}

/** The first two tags as mono labels; the first carries the square marker. */
function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1">
      {tags.slice(0, 2).map((tag, i) => (
        <span key={tag} className={i === 0 ? "label label-sq" : "label text-text-muted"}>
          {tag}
        </span>
      ))}
    </p>
  );
}

const linkHover = "transition-colors duration-[400ms] ease-site hover:text-primary";

export function CaseStudiesList({
  initialCaseStudies,
}: {
  initialCaseStudies?: Doc<"caseStudies">[];
}) {
  const live = useQuery(api.caseStudies.listPublished);
  const caseStudies = live === undefined ? initialCaseStudies : live;
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(() => {
    if (!caseStudies) return caseStudies;
    if (filter === "website") return caseStudies.filter(isWebsite);
    if (filter === "ai") return caseStudies.filter((cs) => !isWebsite(cs));
    return caseStudies;
  }, [caseStudies, filter]);

  // Only show the filter once both kinds of work exist.
  const showFilter =
    !!caseStudies &&
    caseStudies.some(isWebsite) &&
    caseStudies.some((cs) => !isWebsite(cs));

  // The first study with a cover is featured; the rest with covers become
  // cards, and studies without one become ruled rows.
  const featured = visible?.find((cs) => cs.imageUrl);
  const cards = visible?.filter((cs) => cs.imageUrl && cs !== featured) ?? [];
  const rows = visible?.filter((cs) => !cs.imageUrl) ?? [];

  return (
    <div className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40">
      {/* Header */}
      <header className="max-w-4xl">
        <p className="label label-sq text-ink">Case studies</p>
        <h1 className="h1 mt-6 text-ink">Real results, real clients.</h1>
        <p className="p-l mt-6 max-w-2xl text-muted">
          Computer vision, AI image detection, and LLM automation projects,
          plus the websites we build and maintain for small businesses, with
          the numbers from each build.
        </p>
      </header>

      {showFilter && (
        <div
          role="tablist"
          aria-label="Filter case studies"
          className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-b border-divider"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`label -mb-px cursor-pointer border-b pb-3 transition-colors duration-[400ms] ease-site ${
                  active
                    ? "border-ink text-ink"
                    : "border-transparent text-text-muted hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      )}

      {visible === undefined ? (
        <div className="mt-14 grid animate-pulse gap-x-[var(--grid-gutter)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <div className="aspect-[4/3] rounded bg-divider/40" />
              <div className="mt-4 h-3 w-24 rounded bg-divider/40" />
              <div className="mt-3 h-5 w-3/4 rounded bg-divider/40" />
              <div className="mt-2 h-4 w-1/2 rounded bg-divider/40" />
            </div>
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-14 border-t border-divider py-20">
          <p className="p-l text-text-muted">No case studies yet. Check back soon!</p>
        </div>
      ) : (
        <>
          {featured && (
            <Link
              href={`/case-studies/${featured.slug}`}
              className={`cta group mt-14 grid gap-x-[var(--grid-gutter)] gap-y-8 lg:grid-cols-12 lg:items-end ${linkHover}`}
            >
              <div className="aspect-[16/10] overflow-hidden rounded bg-ink lg:col-span-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.imageUrl}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-[800ms] ease-site group-hover:scale-[1.025]"
                />
              </div>
              <div className="lg:col-span-5 lg:pb-2">
                <Tags tags={featured.tags} />
                <h2 className="h3 mt-5">{featured.title}</h2>
                <p className="p-s mt-3 text-text-muted">{featured.client}</p>
                <p className="mt-5 max-w-md text-muted">{featured.description}</p>
                <span className="label mt-8 inline-flex items-center gap-2 border-b border-current pb-1">
                  Read the {featured.client} case study <Arrow />
                </span>
              </div>
            </Link>
          )}

          {cards.length > 0 && (
            <div className="mt-[var(--section-y)] grid gap-x-[var(--grid-gutter)] gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((cs) => (
                <Link
                  key={cs._id}
                  href={`/case-studies/${cs.slug}`}
                  className={`group block ${linkHover}`}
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
                  <div className="mt-4">
                    <Tags tags={cs.tags} />
                  </div>
                  <h2 className="h6 mt-3">{cs.title}</h2>
                  <p className="p-s mt-2 text-text-muted">{cs.client}</p>
                  <p className="p-s mt-3 line-clamp-3 text-muted">{cs.description}</p>
                </Link>
              ))}
            </div>
          )}

          {rows.length > 0 && (
            <div className="mt-[var(--section-y)] border-b border-divider">
              {rows.map((cs) => (
                <Link
                  key={cs._id}
                  href={`/case-studies/${cs.slug}`}
                  className={`cta grid gap-x-[var(--grid-gutter)] gap-y-3 border-t border-divider py-6 lg:grid-cols-12 lg:items-baseline ${linkHover}`}
                >
                  <div className="lg:col-span-3">
                    <Tags tags={cs.tags} />
                  </div>
                  <div className="lg:col-span-4">
                    <h2 className="h6">{cs.title}</h2>
                    <p className="p-s mt-2 text-text-muted">{cs.client}</p>
                  </div>
                  <p className="p-s line-clamp-3 text-muted lg:col-span-4">{cs.description}</p>
                  <span className="hidden justify-self-end lg:col-span-1 lg:block">
                    <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
