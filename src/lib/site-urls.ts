import type { MetadataRoute } from "next";
import { api } from "../../convex/_generated/api";
import { convexServer } from "@/lib/convexServer";
import { services } from "@/lib/services";
import {
  getPublishedNewsletterPosts,
  mergeBlogPosts,
  type BlogPost,
} from "@/lib/newsletterPosts";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

export interface SiteUrl {
  /** Root-relative path, e.g. "/services". */
  path: string;
  /** Human-readable label for the HTML sitemap. */
  label: string;
  changeFrequency: ChangeFrequency;
  priority: number;
  lastModified?: Date;
}

export interface SiteSection {
  title: string;
  urls: SiteUrl[];
}

const companyUrls: SiteUrl[] = [
  { path: "/", label: "Home", changeFrequency: "monthly", priority: 1.0 },
  { path: "/services", label: "Services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", label: "Contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/clips", label: "Free Sira Clips toolkit", changeFrequency: "monthly", priority: 0.8 },
  { path: "/mobile-mechanics", label: "Phone answering for mobile mechanics", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", label: "Privacy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms", label: "Terms", changeFrequency: "yearly", priority: 0.2 },
];

const serviceUrls: SiteUrl[] = services.map((service) => ({
  path: `/services/${service.slug}`,
  label: service.title,
  changeFrequency: "monthly",
  priority: 0.7,
}));

/**
 * Single source of truth for every public URL on the site, grouped by section.
 * Consumed by both `sitemap.ts` (machine-readable sitemap.xml) and
 * `sitemap/page.tsx` (human-readable /sitemap). Dynamic Convex-backed slugs
 * (blog posts, case studies) are fetched at request time; if Convex is
 * unreachable the section falls back to its static landing page only.
 */
export async function getSiteSections(): Promise<SiteSection[]> {
  let convexPosts: BlogPost[] | undefined;
  let caseStudyUrls: SiteUrl[] = [];

  try {
    const [posts, caseStudies] = await Promise.all([
      convexServer.query(api.posts.listPublished),
      convexServer.query(api.caseStudies.listPublished),
    ]);
    convexPosts = posts;

    caseStudyUrls = caseStudies.map((cs) => ({
      path: `/case-studies/${cs.slug}`,
      label: cs.title,
      changeFrequency: "yearly",
      priority: 0.6,
      lastModified: new Date(cs.updatedAt ?? cs.publishedAt ?? cs.createdAt),
    }));
  } catch {
    // Convex unreachable at build time — fall back to static landing pages only.
  }

  // Newsletter issues live in the repo, so they are listed even when Convex is down.
  const blogPostUrls: SiteUrl[] = (
    mergeBlogPosts(convexPosts ?? [], getPublishedNewsletterPosts()) ?? []
  ).map((post) => ({
    path: `/blog/${post.slug}`,
    label: post.title,
    changeFrequency: "yearly",
    priority: 0.6,
    lastModified: new Date(post.updatedAt ?? post.publishedAt ?? post.createdAt),
  }));

  return [
    { title: "Company", urls: companyUrls },
    { title: "Services", urls: serviceUrls },
    {
      title: "Blog",
      urls: [
        { path: "/blog", label: "Blog", changeFrequency: "weekly", priority: 0.8 },
        ...blogPostUrls,
      ],
    },
    {
      title: "Case Studies",
      urls: [
        { path: "/case-studies", label: "Case Studies", changeFrequency: "weekly", priority: 0.8 },
        ...caseStudyUrls,
      ],
    },
  ];
}
