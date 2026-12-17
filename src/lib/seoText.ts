import type { Metadata } from "next";

/**
 * Length rules for search snippets. CMS titles and descriptions are written
 * for the page itself and can run long, so every CMS-backed page passes them
 * through these helpers before they become <title> and meta description.
 */
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;
const BRAND_SUFFIX = " | SIRA"; // must match the root layout's title template

/**
 * Hand-written search titles/descriptions for CMS entries whose on-page
 * title or summary is too long for a search result. Keyed by URL path.
 * Titles here are the part before " | SIRA".
 */
export const SEO_OVERRIDES: Record<string, { title?: string; description?: string }> = {
  "/blog/ai-powered-document-processing-data-extraction-at-scale": {
    title: "AI Document Processing: Data Extraction at Scale",
    description:
      "Manual data entry from invoices, forms, and contracts is slow and error-prone. Here's how AI document processing automates extraction at scale.",
  },
  "/blog/custom-ml-models-vs-off-the-shelf-ai-when-to-build": {
    title: "Custom ML Models vs Off-the-Shelf AI: When to Build",
    description:
      "Off-the-shelf AI is faster to start, but custom ML models win on differentiation and cost at scale. A clear framework for when to build vs. buy.",
  },
  "/blog/how-to-build-multi-agent-ai-system-business-operations": {
    title: "How to Build Multi-Agent AI for Business Operations",
    description:
      "A practical guide to multi-agent AI for business operations: scoping roles, coordinating agents, keeping humans in the loop, and shipping to production.",
  },
  "/case-studies/ai-email-classification-industrial-manufacturer": {
    description:
      "An AI email classifier that sorts inbound customer emails into 10 categories with confidence scores, replacing manual triage and speeding up replies.",
  },
  "/case-studies/ai-generated-image-detection-insurance-claims": {
    description:
      "A proof-of-concept model that scores uploaded insurance claim photos for the likelihood they were AI-generated.",
  },
  "/case-studies/horseman-wellness-club-shopify": {
    title: "Shopify Build for a Chef-Run Meal-Prep Club",
    description:
      "Shopify setup and upkeep for a chef-run meal-prep club: weekly ordering with a Friday cutoff, pickup orders, and a photography-led brand.",
  },
  "/case-studies/jorge-siesta-key-vacation-rental": {
    title: "Direct-Booking Website for a Siesta Key Rental",
    description:
      "An editorial-style website for a renovated Siesta Key condo, giving the owner a fast, shareable home for the property outside the listing sites.",
  },
  "/case-studies/performance-meal-prep-shopify": {
    title: "Shopify Maintenance for a Meal-Prep Delivery Business",
    description:
      "Ongoing Shopify maintenance for a weekly meal-prep delivery business: menu updates, delivery-cutoff messaging, theme fixes, and a reliable checkout.",
  },
  "/case-studies/real-time-poker-computer-vision": {
    title: "Real-Time Computer Vision for Poker Game State",
    description:
      "Built the capture pipeline and region-of-interest framework for a real-time poker computer vision engine that reads game state.",
  },
  "/case-studies/rowhome-magazine-website-rebuild": {
    description:
      "In progress: a ground-up rebuild of a Philadelphia neighborhood magazine's WordPress site, with a new editorial design, neighborhood navigation and login.",
  },
};

/** Cut text to at most `max` chars on a word boundary, adding an ellipsis. */
function clampWords(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:—–-]+$/, "");
  return `${base}…`;
}

/**
 * Meta description within ~160 chars. Prefers ending on a full sentence;
 * otherwise cuts on a word boundary.
 */
export function seoDescription(text: string, path?: string): string {
  const override = path ? SEO_OVERRIDES[path]?.description : undefined;
  const value = (override ?? text).trim();
  if (value.length <= DESCRIPTION_MAX) return value;
  const window = value.slice(0, DESCRIPTION_MAX);
  const sentenceEnd = Math.max(window.lastIndexOf(". "), window.lastIndexOf("? "), window.lastIndexOf("! "));
  if (sentenceEnd >= 70) return window.slice(0, sentenceEnd + 1);
  return clampWords(value, DESCRIPTION_MAX);
}

/**
 * Search title within ~60 chars including the " | SIRA" suffix.
 * Returns the plain title (the layout template adds the brand) when it fits,
 * otherwise an absolute title without the brand, shortened at a natural break
 * (colon or dash) or a word boundary if it still runs long.
 */
export function seoTitle(title: string, path?: string): { metadata: Metadata["title"]; text: string } {
  const value = ((path ? SEO_OVERRIDES[path]?.title : undefined) ?? title).trim();
  if (value.length + BRAND_SUFFIX.length <= TITLE_MAX) return { metadata: value, text: value };
  if (value.length <= TITLE_MAX) return { metadata: { absolute: value }, text: value };
  const breakAt = value.search(/: | — | – | - /);
  const short = breakAt >= 20 && breakAt <= TITLE_MAX ? value.slice(0, breakAt) : clampWords(value, TITLE_MAX);
  return { metadata: { absolute: short }, text: short };
}
