import rawPosts from "@/content/newsletter/posts.json";

/**
 * Weekly newsletter ("The Sira Signal") issues published to the blog.
 *
 * Each issue lives as one entry in `src/content/newsletter/posts.json`, added
 * by a pull request. Merging the PR deploys the site; the post then goes live
 * at its `publishedAt` time (so a Monday merge can publish Tuesday 8 AM ET).
 * Content is HTML that the blog renders with the site's `.prose` styles, so it
 * matches every other post. See docs/newsletter.md for the entry format.
 */
export interface NewsletterPostEntry {
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  /** ISO 8601 date-time with offset, e.g. "2026-12-22T08:00:00-05:00". */
  publishedAt: string;
  /** ISO 8601 date-time of the last edit; defaults to publishedAt. */
  updatedAt?: string;
  /** HTML body: p, h2, h3, ul, ol, li, a, strong, em, blockquote, hr. */
  content: string;
}

/** The fields the blog list and post page read, shared by Convex and file posts. */
export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  publishedAt?: number;
  createdAt: number;
  updatedAt: number;
  coverImage?: string;
}

export function toBlogPost(entry: NewsletterPostEntry): BlogPost {
  const publishedAt = Date.parse(entry.publishedAt);
  const updatedAt = entry.updatedAt ? Date.parse(entry.updatedAt) : publishedAt;
  return {
    _id: `newsletter:${entry.slug}`,
    title: entry.title,
    slug: entry.slug,
    excerpt: entry.excerpt,
    content: entry.content,
    tags: entry.tags,
    published: true,
    publishedAt,
    createdAt: publishedAt,
    updatedAt,
  };
}

const entries = rawPosts as NewsletterPostEntry[];

/** Newsletter posts whose publish time has arrived, newest first. */
export function getPublishedNewsletterPosts(
  now: number = Date.now(),
  source: NewsletterPostEntry[] = entries,
): BlogPost[] {
  return source
    .map(toBlogPost)
    .filter((post) => !Number.isNaN(post.publishedAt) && (post.publishedAt ?? 0) <= now)
    .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0));
}

/** One published newsletter post by slug, or null. */
export function getNewsletterPost(
  slug: string,
  now: number = Date.now(),
  source: NewsletterPostEntry[] = entries,
): BlogPost | null {
  return getPublishedNewsletterPosts(now, source).find((post) => post.slug === slug) ?? null;
}

/**
 * Merge Convex posts with newsletter posts, newest first. A Convex post wins
 * when both use the same slug, so an admin edit can always override a file.
 */
export function mergeBlogPosts<T extends BlogPost>(
  convexPosts: T[] | undefined,
  newsletterPosts: BlogPost[],
): BlogPost[] | undefined {
  if (convexPosts === undefined) {
    return newsletterPosts.length > 0 ? newsletterPosts : undefined;
  }
  const slugs = new Set(convexPosts.map((post) => post.slug));
  return [...convexPosts, ...newsletterPosts.filter((post) => !slugs.has(post.slug))].sort(
    (a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0),
  );
}
