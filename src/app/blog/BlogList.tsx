"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";
import { format } from "date-fns";
import { Arrow } from "@/components/ui/cta-button";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { mergeBlogPosts, type BlogPost } from "@/lib/newsletterPosts";

const linkHover = "transition-colors duration-[400ms] ease-site hover:text-primary";

function postDate(post: BlogPost, pattern: string) {
  return post.publishedAt ? format(new Date(post.publishedAt), pattern) : "Draft";
}

function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1">
      {tags.map((tag, i) => (
        <span key={tag} className={i === 0 ? "label label-sq" : "label text-text-muted"}>
          {tag}
        </span>
      ))}
    </p>
  );
}

export function BlogList({
  initialPosts,
  newsletterPosts = [],
}: {
  initialPosts?: BlogPost[];
  /** Published newsletter issues from src/content/newsletter, merged in by date. */
  newsletterPosts?: BlogPost[];
}) {
  const live = useQuery(api.posts.listPublished);
  const posts = mergeBlogPosts(live === undefined ? initialPosts : live, newsletterPosts);
  const [featured, ...rest] = posts ?? [];

  return (
    <div className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40">
      {/* Header */}
      <header className="max-w-4xl">
        <p className="label label-sq text-ink">Blog</p>
        <h1 className="h1 mt-6 text-ink">Notes from building AI systems</h1>
        <p className="p-l mt-6 max-w-2xl text-muted">
          Thoughts on machine learning, AI implementation, and building
          intelligent systems.
        </p>
      </header>

      {posts === undefined ? (
        <div className="mt-14 animate-pulse border-b border-divider">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border-t border-divider py-8">
              <div className="h-3 w-24 rounded bg-divider/40" />
              <div className="mt-4 h-6 w-2/3 rounded bg-divider/40" />
              <div className="mt-3 h-4 w-1/2 rounded bg-divider/40" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="mt-14 border-t border-divider py-20">
          <p className="p-l text-text-muted">No posts yet</p>
        </div>
      ) : (
        <>
          {/* Featured: the newest post */}
          <article className="mt-14 border-t border-divider">
            <Link
              href={`/blog/${featured.slug}`}
              className={`cta grid gap-x-[var(--grid-gutter)] gap-y-6 py-10 lg:grid-cols-12 ${linkHover}`}
            >
              <div className="lg:col-span-3">
                <time className="label text-text-muted">{postDate(featured, "MMM d, yyyy")}</time>
                <div className="mt-3">
                  <Tags tags={featured.tags} />
                </div>
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <h2 className="h3">{featured.title}</h2>
                <p className="p-l mt-5 max-w-[46rem] text-muted">{featured.excerpt}</p>
                <span className="label mt-8 inline-flex items-center gap-2 border-b border-current pb-1">
                  Read <Arrow />
                </span>
              </div>
            </Link>
          </article>

          {/* The rest as ruled rows */}
          <div className="border-b border-divider">
            {rest.map((post) => (
              <article key={post._id}>
                <Link
                  href={`/blog/${post.slug}`}
                  className={`cta grid gap-x-[var(--grid-gutter)] gap-y-3 border-t border-divider py-6 lg:grid-cols-12 lg:items-baseline ${linkHover}`}
                >
                  <div className="lg:col-span-3">
                    <time className="label text-text-muted">{postDate(post, "MMM d, yyyy")}</time>
                    <div className="mt-3">
                      <Tags tags={post.tags} />
                    </div>
                  </div>
                  <div className="lg:col-span-7 lg:col-start-5">
                    <h2 className="h6">{post.title}</h2>
                    <p className="p-s mt-2 line-clamp-2 max-w-[46rem] text-muted">{post.excerpt}</p>
                  </div>
                  <span className="hidden justify-self-end lg:col-span-1 lg:block">
                    <span className="sr-only">Read</span>
                    <Arrow />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </>
      )}

      <NewsletterSignup className="mt-[clamp(4rem,6vw+2rem,8rem)]" />
    </div>
  );
}
