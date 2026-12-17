# 2027 offer pages on sira.services: design

Date: 2026-12-16
Status: awaiting approval

## Intent

Sira has 16 offer ideas for 2027 (tracked in `Product-Service/Sira_2027_Offer_Sheet.xlsx`).
The site should present them so that a buyer searching for one of them in Google,
ChatGPT or Claude can find a Sira page that answers the question directly.
The services page becomes the centre of the site, and the About page goes away.

## Goals

- One indexable page per launched offer, written around the phrase a buyer searches for.
- A services page that organises all 16 offers into families and feels more dynamic,
  in the spirit of ntop.com (few top-level groups, one page per offering, scroll motion).
- Remove `/about` without losing the founder signals search engines and assistants use.
- Launch in waves, so every live page has real substance behind it.

## Non-goals

- No pages for offers that have no defined scope yet.
- No change to blog, case studies, admin, books, or the paid-ad landing pages
  (`/ai-receptionist`, `/multi-account-social`, `/mobile-mechanics`, `/clips`).
- No new CMS. Offers stay in code, as services do today.

## Anti-goals

- Thin or near-duplicate pages published only to cover a keyword.
- Invented prices, client names, results or testimonials.
- Motion that hides content from crawlers or hurts page speed. All offer text must be
  in the server-rendered HTML.

## Approaches considered

1. **Extend the existing services list (chosen).** `src/lib/services.ts` already drives
   detail pages, FAQ and Service structured data, the sitemap and `/llms.txt`. Add
   fields for family and launch status, add entries, rebuild the listing page.
   Least new machinery, and existing URLs keep their search history.
2. **Separate `/offers/<slug>` section.** Clean split between old services and new
   offers, but it splits link equity across two sections and duplicates the SEO plumbing.
3. **Offers in Convex with an admin editor.** Editable without a deploy, but pages would
   depend on a runtime fetch and the content changes rarely. Not worth it yet.

Julio chose to launch in waves instead of all 16 at once, and to drop Computer Vision.

## Design

### Families

Five families group the 16 offers on the services page and in the nav dropdown:

| Family | Offers |
|---|---|
| Strategy and enablement | AI Audit, Fractional AI Operators, AI Training, Personal AI Stack |
| Agents | Managed Agent Fleet, IT for Agents |
| Knowledge and models | Company Brain, Custom Company Models |
| Revenue | Follow-up Department, Lead-Leak Teardown, AI Outbound, AEO/SEO/Paid Ads, Revenue Pilots, Content Factory |
| Build | Software Factory, Reverse Engineering Legacy Tools, AI Process Automation, Websites and Maintenance |

Family names and grouping are Claude's call and easy to change.

### Wave one

Chosen by Claude because each has existing proof or a scope that can be defined now:

| Offer | URL | Basis |
|---|---|---|
| Managed Agent Fleet | `/services/ai-agent-orchestration` (kept, reframed) | Existing page, agent blog post |
| Custom Company Models | `/services/machine-learning-development` (kept, reframed) | Existing page, image-detection case study |
| AI Process Automation | `/services/ai-process-automation` (kept) | Email-classification case study |
| Websites and Maintenance | `/services/websites-and-maintenance` (kept) | Four website case studies |
| Follow-up Department | `/services/lead-follow-up-automation` (new) | AI receptionist and mobile-mechanics pages |
| Lead-Leak Teardown | `/services/lead-leak-teardown` (new) | Fixed-scope diagnostic, entry offer |
| AI Audit | `/services/ai-audit` (new) | Fixed-scope assessment, entry offer |

Keeping Websites is Claude's call: it has the most case studies and Julio did not say to drop it.

The other nine offers appear on the services page as named cards with one line each and
a "Planned for 2027" label, without a detail page. Each gets a page when it has a brief.

### Computer Vision

Remove the `computer-vision-solutions` entry. Permanent redirect from
`/services/computer-vision-solutions` to `/services/machine-learning-development`.
Computer-vision case studies and blog posts stay; they support Custom Company Models.

### Offer page template

Extends the current `/services/[slug]` page. Order:

1. Eyebrow (family), keyword-led H1, and a two-sentence direct answer to "what is this and who is it for".
2. Who it is for, and the trigger that makes someone buy.
3. What you get (deliverables list).
4. How it runs (steps and typical timeline).
5. Price line: a starting price or range when Julio supplies one, otherwise "Scoped on a free 30-minute call".
6. Related case study, when one exists.
7. FAQ (four to six real buyer questions).
8. Related offers in the same family, and the booking CTA.

Structured data per page: Service, FAQPage and BreadcrumbList as today, plus an `offers`
price on Service only when a real price exists.

### Services page

- Hero with a short statement and the booking CTA.
- Sticky family switcher that scrolls to each family and highlights the active one.
- Offer cards per family, revealed on scroll with the existing `Reveal` component;
  launched offers link to their page, planned ones do not.
- The four-step process block (kept).
- A compact founder block: Julio Aira, licensed Professional Engineer, Charlotte NC,
  English and Spanish, with a link to case studies. Anchor `#founder`.
- Closing CTA.

All content server-rendered; the switcher and motion are progressive enhancement.
ItemList structured data lists the launched offers.

The reference site's animations could not be inspected from its HTML, so the motion
here follows its structure, not a copy of its effects. Julio reviews the look on a
preview deploy before it goes live.

### Removing About

- Delete `src/app/about`. Permanent redirect `/about` to `/services#founder`.
- Remove About from navigation, footer and `site-urls.ts`.
- Repoint the founder `@id` and `url` in `seo.ts` to `/services#founder`, and update
  the comment that cites `/about`.
- Home page gets the same compact founder block.

### Navigation

Services becomes a dropdown listing the five families with their launched offers.
Order: Services, Case studies, Blog, Contact.

### Discovery outside the code (Julio's actions)

- Verify the site and submit the sitemap in Google Search Console and Bing Webmaster Tools.
- Update the LinkedIn company page and Upwork profile to name the wave-one offers.
- One supporting blog post per new offer (cost, comparison, or "how to tell if you need it").

### Measuring

Monthly check of impressions and rankings per offer page, plus whether assistants name
Sira for the target phrases. Results go into the offer sheet's evidence column.

## Constraints

- Next.js 14 App Router, Tailwind design system v2, existing `Reveal` and `SectionHeading`.
- Canonical origin is `https://www.sira.services`.
- Existing tests (`npm test`) and lint must pass.

## Left to the builder

- Exact copy for each wave-one page, written from the existing pages and case studies.
  Anything that would need a number or a claim Sira cannot back is left out.
- Target phrase per page, chosen with keyword data if a connected SEO tool is available.
- Component breakdown and motion details.
- Card imagery for the three new offers (reuse case-study covers until new art exists).

## Open for Julio

- Prices or ranges for AI Audit, Lead-Leak Teardown and Follow-up Department, if you want them shown.
