import rawPosts from "@/content/newsletter/posts.json";
import {
  getNewsletterPost,
  getPublishedNewsletterPosts,
  mergeBlogPosts,
  toBlogPost,
  type BlogPost,
  type NewsletterPostEntry,
} from "@/lib/newsletterPosts";

const entry = (over: Partial<NewsletterPostEntry> = {}): NewsletterPostEntry => ({
  title: "AI This Week",
  slug: "ai-this-week",
  excerpt: "What changed in AI this week.",
  tags: ["ai-news", "the-sira-signal"],
  publishedAt: "2026-12-22T08:00:00-05:00",
  content: "<p>Hello</p>",
  ...over,
});

const NOW = Date.parse("2026-12-23T00:00:00Z");

describe("newsletter posts", () => {
  it("maps an entry to a published blog post", () => {
    const post = toBlogPost(entry());
    expect(post._id).toBe("newsletter:ai-this-week");
    expect(post.published).toBe(true);
    expect(post.publishedAt).toBe(Date.parse("2026-12-22T13:00:00Z"));
    expect(post.updatedAt).toBe(post.publishedAt);
  });

  it("hides posts scheduled for later and sorts newest first", () => {
    const posts = getPublishedNewsletterPosts(NOW, [
      entry({ slug: "old", publishedAt: "2026-12-15T08:00:00-05:00" }),
      entry({ slug: "new", publishedAt: "2026-12-22T08:00:00-05:00" }),
      entry({ slug: "future", publishedAt: "2026-12-29T08:00:00-05:00" }),
      entry({ slug: "bad-date", publishedAt: "not a date" }),
    ]);
    expect(posts.map((p) => p.slug)).toEqual(["new", "old"]);
  });

  it("finds one post by slug only once it is live", () => {
    const source = [entry({ slug: "future", publishedAt: "2027-01-05T08:00:00-05:00" })];
    expect(getNewsletterPost("future", NOW, source)).toBeNull();
    expect(getNewsletterPost("future", Date.parse("2027-01-06T00:00:00Z"), source)?.slug).toBe(
      "future",
    );
  });

  it("merges with Convex posts by date and lets Convex win a slug clash", () => {
    const convex: BlogPost[] = [
      { ...toBlogPost(entry({ slug: "clash", title: "From Convex" })), _id: "c1" },
      {
        ...toBlogPost(entry({ slug: "older", publishedAt: "2026-11-01T08:00:00-05:00" })),
        _id: "c2",
      },
    ];
    const files = [
      toBlogPost(entry({ slug: "clash", title: "From file" })),
      toBlogPost(entry({ slug: "newest", publishedAt: "2026-12-29T08:00:00-05:00" })),
    ];
    const merged = mergeBlogPosts(convex, files)!;
    expect(merged.map((p) => p.slug)).toEqual(["newest", "clash", "older"]);
    expect(merged.find((p) => p.slug === "clash")?.title).toBe("From Convex");
  });

  it("shows file posts while Convex is still loading", () => {
    expect(mergeBlogPosts(undefined, [])).toBeUndefined();
    expect(mergeBlogPosts(undefined, [toBlogPost(entry())])).toHaveLength(1);
  });

  it("every committed issue is well formed", () => {
    const entries = rawPosts as NewsletterPostEntry[];
    const slugs = new Set<string>();
    for (const e of entries) {
      expect(e.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(slugs.has(e.slug)).toBe(false);
      slugs.add(e.slug);
      expect(e.title.trim()).not.toBe("");
      expect(e.excerpt.trim()).not.toBe("");
      expect(Number.isNaN(Date.parse(e.publishedAt))).toBe(false);
      expect(e.publishedAt).toMatch(/(Z|[+-]\d{2}:\d{2})$/);
      expect(e.content).not.toMatch(/<script|<style|<iframe|\son\w+=/i);
    }
  });
});
