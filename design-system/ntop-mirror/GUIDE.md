# Restyling sira.services after ntop.com

Source studied: ntop.com on 2026-12-17. All 116 sitemap URLs were classified, one page of each type was downloaded with its 60 stylesheets, and every value below is read from that CSS. The live template that applies these rules to SIRA content is `index.html` in this folder.

What is borrowed is the design language: palette logic, type scale, grid, dividers, block library and motion. What is not borrowed: ntop's logo, copy, imagery, videos and font files.

## 1. What makes the site look the way it does

Ten traits carry almost all of the look. Get these right and the rest follows.

1. **Two colors.** Warm off-white `#F6F2EF` and near-black `#0D0C0B`. One accent (blue `#16489D`) appears only on hover.
2. **One grotesk, two weights.** Aeonik at 500 (body) and 600 (headings). No bold, no italic, no serif.
3. **Very large, tight headings.** Up to 127px, line height 0.92 to 1.15, letter spacing -0.02em.
4. **Mono uppercase labels.** Aeonik Fono, 12px, used for nav, buttons, eyebrows, captions and form labels. Eyebrows carry an 8px solid square.
5. **Full-bleed 12-column grid.** No max-width container. Margins scale 24 to 64px, gutters 16 to 24px. 8 columns below 940px.
6. **Lines instead of boxes.** 1px solid lines separate sections and rows. 1px dashed lines separate columns. Cards have no background, border or shadow.
7. **4px radius everywhere.** Buttons, media, inputs, dropdowns.
8. **No decoration.** No shadows, gradients, glass, grain or glow. Media (video, renders) is the only visual richness.
9. **One easing curve.** `cubic-bezier(.15,1,.3,1)` at 0.2s, 0.4s or 0.8s.
10. **Light and dark as a token swap.** Sections flip theme by overriding five variables, and the change animates over 0.8s.

## 2. Tokens

### Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `--clr-bg` | `#F6F2EF` | `#0D0C0B` | Page and section background |
| `--clr-header` | `#0D0C0B` | `#F6F2EF` | Headings, body, primary button fill |
| `--clr-text` | `#6D6C6A` | `#C8C4BF` | Secondary copy, labels |
| `--clr-border` | `#C8C4BF` | `#323232` | All lines |
| `--clr-highlight` | `#16489D` | `#1D70FF` | Hover states only |

Extra grays: `#323232`, `#9A9A9A`.

**Accent decision.** The template puts SIRA terracotta `#C15D3B` in the highlight slot so the site stays recognizably SIRA. The accent is hover-only, so this does not change the look. A toggle in the template shows the blue for comparison. This is the one open choice; see section 8.

### Type

Fluid between 375px and 1440px viewports. Scale ratio is 1.2 on mobile and 1.25 on desktop.

| Class | Size (px) | Line height | Tracking | Weight |
|---|---|---|---|---|
| `h0` | 42 → 127 | 0.92 | -0.02em | 600 |
| `h1` | 40 → 81 | 0.97 | -0.02em | 600 |
| `h2` | 33 → 65 | 1.00 | -0.02em | 600 |
| `h3` | 28 → 52 | 1.10 | -0.02em | 600 |
| `h4` | 23 → 42 | 1.15 | -0.02em | 600 |
| `h5` | 19 → 33 | 1.20 | -0.02em | 600 |
| `h6` | 19 → 27 | 1.30 | -0.01em | 600 |
| `p-l` | 14 → 21 | 1.40 | -0.01em | 500 |
| `p` | 14 → 17 | 1.40 | -0.01em | 500 |
| `p-s` | 14 | 1.40 | -0.01em | 500 |
| `label` | 12 | 1.20 | 0 | 500, mono, uppercase |

The exact `clamp()` formulas are in `index.html`.

**Fonts.** Aeonik and Aeonik Fono are commercial (CoType Foundry). Two routes:

- Free: **Geist** and **Geist Mono**, loaded from the `geist` npm package (Next 14.2 does not list them in `next/font/google`). Closest free match; this is what the site now uses.
- Exact: license Aeonik and Aeonik Fono and load with `next/font/local`.

### Space, shape, motion

| Token | Value |
|---|---|
| Grid | 12 columns, 8 below 940px |
| Gutter | 16 → 24px |
| Page margin | 24 → 64px |
| Section padding (block) | 48 → 96px |
| Closing CTA top padding | 96 → 192px |
| Card column gap | 48px, dashed divider centered in it |
| Radius | 4px |
| Shadow | none |
| Easing | `cubic-bezier(.15,1,.3,1)` |
| Durations | 0.2s color, 0.4s state, 0.8s reveal and theme |
| Breakpoints | 768, 940 (main), 1100, 1440 |

## 3. Components

**Buttons.** Rectangular, 4px radius, padding 1em, mono uppercase 12px label, arrow icon at the right rotated -45°.

- Primary: black fill. Hover: fill becomes the accent, arrow rotates to 0°, label rolls up and is replaced by a duplicate from below.
- Outline: page-colored fill, black border. Hover: inverts.
- Text: no box, underline that wipes out on hover.

**Header.** Sticky. Transparent at page top, solid once scrolled, slides away on scroll down and back on scroll up. Logo left, mono uppercase nav centered, outline CTA right. Dropdowns are page-colored panels with dashed column dividers, and the page dims behind them.

**Section rule.** A 1px line with a 12px tick at each end, placed above a section's intro.

**Eyebrow.** 8px square plus mono label. Replaces SIRA's `╱ eyebrow`.

**Media.** 4px radius, fixed aspect ratio (1.6 for cards, 4:3 for resource cards, 16:9 for video). Hover scales the image to 1.025 over 0.6s. Hero media fades in from scale 0.8 with a clip-path inset.

**Form fields.** Mono uppercase label above, 1px border, 4px radius, transparent background, 12 to 16px padding. Errors are small mono uppercase, right-aligned.

**Footer.** Top rule, wordmark in a 3-column slot, four link columns with mono headings, copyright row in mono.

## 4. Block library

ntop builds every page from about 20 blocks. Each has a counterpart in the template.

| ntop block | What it is | Template section |
|---|---|---|
| `page-header media-top full-screen` | Full-height media, h0 bottom-left, lede and CTA bottom-right | Hero |
| `page-header media-right` | h0 over a sticky row with lede left and small media right | variant of Hero |
| `page-header text-only` / `text-split` | Heading-only hero for inner pages | use Hero without media |
| `logo-marquee` | Scrolling client logos, single color | Logo strip |
| `text-and-small-media` | h3 statement at 8 columns, small captioned media at right | Statement |
| `stats` | 3 big numbers with mono captions, dashed dividers | Stats |
| `three-up` | 2 or 3 media cards with dashed dividers | Three-up |
| `list layout-num` / `layout-text` | Numbered or plain rows with solid top rules | Numbered list |
| `industry-list` | Large linked rows, often on dark | Service rows |
| `side-scroll` / `platform-feature` | Pinned heading with scrolling feature panels | not in template; build with GSAP ScrollTrigger |
| `text-and-media` | 50/50 copy and media | compose from grid |
| `image-grid`, `full-width-media`, `full-media-with-links` | Media-led bands | compose from grid |
| `testimonials layout-l` / `layout-s` | Large quote, mono attribution, logo, Next control | Testimonial |
| `logo-features` | Heading plus logo grid | Logo strip variant |
| `accordion` | h4 or h5 questions between solid rules | Accordion |
| `resource-feature`, `resource-card-grid`, `featured-resources` | List cards and 4:3 image cards with filter | Article list |
| `detail-page-header`, `detail-page-content`, `detail-page-more` | Article header, body with table of contents, related items | see blog recipe below |
| `meta-cards` | Contact details as bordered cells | compose from grid |
| `form-block` | Copy left, form right | Form |
| `sock` | Closing CTA: h1 left, dashed divider, label and button right | Sock |

### Page recipes on ntop

| Page type | Block order |
|---|---|
| Home | hero full-screen → logos → statement → three-up → platform-feature → three-up → industry-list → resource-feature → sock |
| Product | hero media-right → stats → demo → side-scroll → three-up → testimonial → logo-features → accordion → resource-feature → sock |
| Industry | hero text-split → logos → statement → full-media-with-links → full-width-media → testimonial → resource-feature → sock |
| About | hero media-right → stats → numbered list → image grids → sock |
| Careers | hero text-only → stats → text-and-media → list → sock |
| Contact | hero text-only → meta-cards → form |
| Demo request | form → full-width-media → testimonial |
| Resource index | detail header → featured → filterable card grid |
| Article, case study, webinar | detail header → detail content → more |

Every marketing page ends with `sock`. Form pages do not.

## 5. Mapping SIRA onto it

Stack is Next.js 14 with Tailwind 3, so the work is token replacement plus restyling existing components. Routes, data, forms and tracking stay as they are.

### Homepage

| SIRA component | Becomes | Change |
|---|---|---|
| `HeroSection` | hero full-screen | h0 bottom-left, lede and primary button bottom-right, real project video or still behind, dark theme |
| (new) | logo strip | Client logos in one color, if there are enough to show |
| `FeaturesSection` | three-up | Drop card backgrounds, add dashed dividers and 1.6 media |
| `ProtocolSection` | numbered list | Three rows: mono number, h5 title, muted description |
| `PillarsSection` | stats | Only with real measured numbers; otherwise fold into three-up |
| `ServicesSection` | industry-list | Five family rows at h2 size on the dark band |
| `WorkSection` | resource-feature | List cards from Convex case studies, outline "View all" button |
| `TestimonialsSection` | testimonial layout-l | One large quote at a time, mono attribution, Next control |
| `FounderBlock` | text-and-media | 50/50, portrait at 4px radius |
| `CtaBanner` + `ConversionSection` | sock, then form-block | Sock links to the form; `QualificationIntake` keeps its logic and takes the field styles |

### Other routes

| Route | Recipe |
|---|---|
| `/services` | hero text-split → industry-list (`FamilySwitcher`) → testimonial → sock |
| `/services/[slug]` | hero media-right → stats → three-up → numbered list → accordion → sock |
| `/case-studies`, `/blog` | detail header → featured item → card grid |
| `/case-studies/[slug]`, `/blog/[slug]` | detail header (back link, label, h1, meta row) → body at about 8 columns with table of contents → more |
| `/contact` | hero text-only → meta-cards → form-block |
| `/ai-receptionist`, `/multi-account-social`, `/mobile-mechanics`, `/clips` | demo-request recipe: form first, then media, then testimonial. Keep the form above the fold; these are ad landing pages |
| `/privacy`, `/terms` | detail header → body |
| `/signin`, `/signup`, `/onboarding` | form-block centered |
| `/admin/*`, `/invoice/*` | Tokens and field styles only; no marketing blocks |

## 6. Implementation order

Each step leaves the site working.

1. **Fonts** (`src/app/layout.tsx`). Replace Space Grotesk, Inter and JetBrains Mono with Geist and Geist Mono. Keep the variable names `--font-display`, `--font-body` and `--font-mono` so existing classes resolve. Point `--font-serif` at the sans so italic flourishes stop rendering as serif until they are removed.
2. **Colors** (`tailwind.config.ts`). Change the constants only: `BACKGROUND` `#F6F2EF`, `SURFACE` `#F6F2EF`, `INK` `#0D0C0B`, `DEEP` `#0D0C0B`, `MUTED` `#6D6C6A`, `DIVIDER` `#C8C4BF`. The semantic aliases keep every existing class working.
3. **Shape** (`tailwind.config.ts`). Set the default radius to 4px and map `pill`, `2.5xl` through `7xl` to 4px so rounded corners flatten site-wide in one change. Empty the `boxShadow` extensions.
4. **Type and grid utilities** (`globals.css`). Add `.h0` to `.h6`, `.p-l`, `.label`, `.rule` and the margin, gutter and section variables from the template. Add the `[data-theme=dark]` block.
5. **Remove decoration** (`globals.css`). Delete `.glass*`, `.noise-overlay`, `.magnetic-btn`, `.gradient-text`, `.grid-bg*`, `.ring-pulse` and the glass variables. Remove `SiteBackdrop` from the layout. Delete `liquid-glass-button.tsx` and `progressive-blur.tsx` once unused.
6. **Shared heading and buttons** (`src/components/ui/section-heading.tsx`). Rewrite `SectionHeading`: square eyebrow, no serif flourish (join it into the title), fluid heading classes. Rewrite the `btn` map to primary, outline and text as specified. Add a `Button` component that renders the roll-up label and arrow so pages do not repeat the markup.
7. **Navigation and Footer.** Apply the header and footer specs. Keep the mobile menu fix from commit `54c295c`.
8. **Homepage blocks**, in page order, using the mapping table.
9. **Inner routes**, in traffic order: ad landing pages, `/services`, case studies, blog, contact, legal.
10. **Motion** (`src/components/ui/motion.tsx`). Set every GSAP and Framer ease to the single curve (`CustomEase` or `[0.15, 1, 0.3, 1]`) and durations to 0.4s or 0.8s. Keep `prefers-reduced-motion` handling.
11. **Docs.** Update `design-system/sira-services/MASTER.md` and the styling line in `CLAUDE.md`.

All eleven steps have been applied to the working tree. `MASTER.md` now holds the day-to-day rules; this guide stays as the reference study.

Steps 1 to 5 change the whole site's feel in under a day. Steps 6 to 9 are where the layouts start matching.

## 7. Checks before shipping

- Contrast: `#6D6C6A` on `#F6F2EF` is about 4.7:1, which passes AA for body text but only just. Do not go lighter for copy.
- Body copy is weight 500 at 14px on mobile. Confirm it reads well in Geist on a real phone; raise the mobile floor to 15 or 16px if not.
- Full-bleed layout on very wide screens: ntop caps hero headings at 1800px. Do the same.
- Landing-page forms stay above the fold at 375px wide.
- Run `npm run lint`, `npm test` and `npm run build`; component tests that assert on class names will need updating.

## 8. Open decisions

1. **Accent**: terracotta (recommended, keeps SIRA identity) or ntop's blue.
2. **Fonts**: Geist (free, recommended to start) or licensed Aeonik.
3. **Hero media**: the look depends on strong full-bleed footage. SIRA needs real project video or stills; without them use the text-only hero rather than stock.

## 9. Limits of this study

Values come from the served HTML and CSS, not from screenshots; the screenshot service did not return during the session. Scroll-driven behavior (`side-scroll`, `platform-feature`, section theme switching) is driven by JavaScript and was read from class names and CSS states, not observed running.
