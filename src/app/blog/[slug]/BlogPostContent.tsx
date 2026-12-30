"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import Link from "next/link";
import { format } from "date-fns";
import type { BlogPost } from "@/lib/newsletterPosts";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { getPostExtras } from "@/lib/postExtras";
import { BOOKING_URL } from "@/lib/seo";
import { Arrow, CtaButton } from "@/components/ui/cta-button";

const shell = "px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40";
const backLink =
  "label inline-flex items-center gap-2 text-text-muted transition-colors duration-[400ms] ease-site hover:text-primary";
const metaRow = "flex items-baseline justify-between gap-6 border-t border-divider py-4";

export function BlogPostContent({
  slug,
  initialPost,
  isStatic = false,
}: {
  slug: string;
  /** Server-fetched post so the article is in the initial HTML for crawlers. */
  initialPost?: BlogPost | null;
  /** A newsletter issue from src/content/newsletter: no live Convex query. */
  isStatic?: boolean;
}) {
  const live = useQuery(api.posts.getBySlug, isStatic ? "skip" : { slug });
  const post = isStatic || live === undefined ? initialPost : live;

  if (post === undefined) {
    return (
      <div className={shell}>
        <div className="max-w-4xl animate-pulse">
          <div className="h-3 w-24 rounded bg-divider/40" />
          <div className="mt-10 h-3 w-40 rounded bg-divider/40" />
          <div className="mt-6 h-14 w-3/4 rounded bg-divider/40" />
          <div className="mt-12 space-y-3">
            <div className="h-4 w-full rounded bg-divider/40" />
            <div className="h-4 w-full rounded bg-divider/40" />
            <div className="h-4 w-5/6 rounded bg-divider/40" />
            <div className="h-4 w-full rounded bg-divider/40" />
            <div className="h-4 w-2/3 rounded bg-divider/40" />
          </div>
        </div>
      </div>
    );
  }

  if (post === null) {
    return (
      <div className={shell}>
        <div className="max-w-2xl">
          <h1 className="h2 text-ink">Post Not Found</h1>
          <p className="p-l mt-6 text-muted">
            The post you are looking for does not exist or has been removed.
          </p>
          <Link href="/blog" className={`${backLink} mt-8`}>
            <Arrow className="h-2.5 w-2.5 rotate-180" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const extras = getPostExtras(slug);

  return (
    <article>
      <div className={shell}>
        <Link href="/blog" className={backLink}>
          <Arrow className="h-2.5 w-2.5 rotate-180" />
          Back to Blog
        </Link>

        <header className="mt-10 max-w-5xl">
          <p className="label label-sq text-ink">Blog</p>
          <h1 className="h1 mt-6 text-ink">{post.title}</h1>
          {extras && <p className="p-l mt-8 max-w-3xl text-ink">{extras.answer}</p>}
        </header>

        <div className="mt-12 grid gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          {/* Meta */}
          <div className="lg:col-span-3">
            <div className="border-b border-divider">
              <div className={metaRow}>
                <span className="label text-text-muted">Published</span>
                <time className="text-right text-ink">
                  {post.publishedAt
                    ? format(new Date(post.publishedAt), "MMMM d, yyyy")
                    : "Draft"}
                </time>
              </div>
              {post.tags.length > 0 && (
                <div className={metaRow}>
                  <span className="label text-text-muted">Topics</span>
                  <span className="flex flex-wrap justify-end gap-x-3 gap-y-1">
                    {post.tags.map((tag) => (
                      <span key={tag} className="label text-ink">
                        {tag}
                      </span>
                    ))}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="lg:col-span-8 lg:col-start-5">
            <div
              className="prose max-w-[46rem]"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            {extras && (
              <section className="prose mt-12 max-w-[46rem]">
                <h2>Frequently asked questions</h2>
                {extras.faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3>{faq.q}</h3>
                    <p>{faq.a}</p>
                  </div>
                ))}
              </section>
            )}
          </div>
        </div>
      </div>

      <div className="px-[var(--grid-margin)] pb-[clamp(4rem,6vw+2rem,8rem)]">
        <NewsletterSignup />
      </div>

      <aside className="border-t border-divider px-[var(--grid-margin)] pb-[var(--section-y)] pt-[clamp(6rem,9vw+3.9rem,12rem)]">
        <div className="flex flex-col gap-y-10 lg:flex-row lg:items-end lg:gap-x-[var(--grid-gutter)]">
          <div className="lg:w-2/3">
            <p className="h1 text-ink">Working on something like this?</p>
          </div>
          <div className="border-t border-dashed border-divider pt-8 lg:w-1/3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-16">
            <p className="max-w-sm text-muted">
              Book a free 30-minute call to talk through your project, or send a short note first.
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
