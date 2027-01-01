import type { Metadata } from "next";

/**
 * Canonical origin. Vercel serves the site on www and redirects the apex
 * domain to it, so canonicals, the sitemap and structured data must all use
 * www — otherwise every canonical points at a URL that redirects.
 */
export const SITE_URL = "https://www.sira.services";

/** Where "Book a call" buttons go. Override per environment if needed. */
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/airadev/work";

export const CONTACT_EMAIL = "julio@sira.services";

/** Same number as the footer, in the format structured data expects. */
export const CONTACT_PHONE = "+1-472-236-8130";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/siradev",
  github: "https://github.com/siraservices",
};

export const FOUNDER_NAME = "Julio Aira";

export const DEFAULT_OG_IMAGE = {
  url: "/og/default.png",
  width: 1200,
  height: 630,
  alt: "SIRA — AI & ML Engineering",
};

/**
 * Builds `Metadata` for a standard (website) page: title, description, canonical,
 * OpenGraph and a matching Twitter card. Article pages build metadata inline so
 * they can set OpenGraph `type: "article"` with publishedTime/authors.
 *
 * Pass `absoluteTitle: true` when the title already contains the brand so the
 * root "%s | SIRA" template is not appended twice.
 */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "SIRA",
      type: "website",
      locale: "en_US",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data (JSON-LD)                                           */
/* ------------------------------------------------------------------ */

const ORG_ID = `${SITE_URL}/#organization`;

/**
 * Service-area business: city/region only, no street address. Matches the
 * "Charlotte, NC" location shown in the founder block on /services.
 */
const ORG_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Charlotte",
  addressRegion: "NC",
  addressCountry: "US",
};

const AREA_SERVED = [
  { "@type": "City", name: "Charlotte", containedInPlace: { "@type": "State", name: "North Carolina" } },
  { "@type": "Country", name: "United States" },
];
/** Anchor of <FounderBlock /> on /services (the old /about redirects there). */
const FOUNDER_ID = `${SITE_URL}/services#founder`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: "SIRA",
        legalName: "Aira Development LLC",
        url: SITE_URL,
        logo: `${SITE_URL}/sira-mark.png`,
        image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        description:
          "Engineer-led AI automation agency in the Charlotte, NC area building custom AI, computer vision, document processing and AI agent systems, plus small business websites.",
        slogan: "AI automation and computer vision, engineered for production.",
        address: ORG_ADDRESS,
        areaServed: AREA_SERVED,
        knowsAbout: [
          "AI automation",
          "AI consulting",
          "Custom AI development",
          "Machine learning",
          "Computer vision",
          "AI document processing",
          "Business process automation",
          "AI agent development",
          "Retrieval-augmented generation",
          "MLOps",
          "Small business website design",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: CONTACT_EMAIL,
          telephone: CONTACT_PHONE,
          areaServed: "US",
          availableLanguage: ["English", "Spanish"],
        },
        founder: { "@id": FOUNDER_ID },
        sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
        potentialAction: {
          "@type": "ScheduleAction",
          target: BOOKING_URL,
          name: "Book a free 30-minute call",
        },
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: FOUNDER_NAME,
        jobTitle: "Founder & AI Engineer",
        description:
          "Licensed Professional Engineer and AI engineer building machine learning, computer vision and automation systems.",
        worksFor: { "@id": ORG_ID },
        url: `${SITE_URL}/services#founder`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "SIRA",
        inLanguage: "en-US",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    serviceType: name,
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
  };
}

/** ItemList of pages, in the order they are shown. */
export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: `${SITE_URL}${item.path}`,
    })),
  };
}

/** FAQPage for a visible FAQ block. Only pass Q&As that are rendered on the page. */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  publishedAt,
  updatedAt,
  tags,
  type = "BlogPosting",
  image,
}: {
  type?: "BlogPosting" | "Article";
  /** Absolute or site-relative image URL; defaults to the site OG image. */
  image?: string;
  title: string;
  description: string;
  path: string;
  publishedAt?: number;
  updatedAt?: number;
  tags?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    image: image
      ? image.startsWith("/")
        ? `${SITE_URL}${image}`
        : image
      : `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
    ...(publishedAt ? { datePublished: new Date(publishedAt).toISOString() } : {}),
    ...(updatedAt || publishedAt
      ? { dateModified: new Date(updatedAt ?? publishedAt!).toISOString() }
      : {}),
    ...(tags?.length ? { keywords: tags.join(", ") } : {}),
    author: { "@id": FOUNDER_ID, "@type": "Person", name: FOUNDER_NAME },
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
