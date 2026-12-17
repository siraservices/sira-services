# SIRA Services design system

> Version 3. These are the shared visual rules for sira.services. The code is the source of truth: tokens in `tailwind.config.ts` and `src/app/globals.css`, motion in `src/lib/motion.ts`. The study this system came from, with the full block library and page recipes, is in `design-system/ntop-mirror/GUIDE.md`; a working template page is `design-system/ntop-mirror/index.html`.

## Global rules

### Color

Five semantic variables drive every surface. Dark bands (`bg-deep` or `data-theme="dark"`) swap them, so components that read the variables work on both.

| Role | Light | Dark | Variable | Tailwind |
|---|---|---|---|---|
| Background | `#F6F2EF` | `#0D0C0B` | `--clr-bg` | `paper`, `background` |
| Headings, ink | `#0D0C0B` | `#F6F2EF` | `--clr-header` | `ink`, `deep` |
| Body text | `#6D6C6A` | `#C8C4BF` | `--clr-text` | `muted`, `text-muted` |
| Rules, borders | `#C8C4BF` | `#323232` | `--clr-border` | `divider` |
| Highlight | `#C15D3B` | `#E79776` | `--clr-highlight` | `primary` |

The site is near-monochrome. Terracotta is a hover and focus color only: no terracotta text, tints or fills at rest. Project imagery carries the color.

### Typography

- **Sans:** Geist (weights 500 and 600), loaded from the `geist` npm package. Used for headings and body.
- **Mono:** Geist Mono, uppercase, 12px, for labels, eyebrows, metadata and button text.
- **Scale:** fluid classes `.h0` to `.h6`, `.p-l`, `.p-s`, `.label`. Do not hand-set heading sizes. Headings track at -0.02em, body at -0.01em.
- **Eyebrows:** `label label-sq` (mono label with an 8px square marker).
- One typeface per heading. No serif or italic flourishes.

### Layout

- Full-bleed 12-column grid (8 columns below 940px). Page margin `var(--grid-margin)`, gutter `var(--grid-gutter)`, section padding `var(--section-y)`; `.section-pad` applies margin and padding together. No centered max-width page containers.
- Structure comes from lines, not boxes: 1px solid rules between sections and rows (`border-t border-divider`, `.rule`), 1px dashed rules between columns.
- One radius: 4px, on every named Tailwind radius. `rounded-full` is for genuine dots and avatars only.
- No shadows, gradients, glass or blur. The `shadow-*` and `.glass*` class names still exist but draw flat.
- Media uses a fixed aspect ratio and the 4px radius.

### Components

- **Buttons:** rectangular, mono uppercase label on the left and an arrow on the right. Use `CtaButton` (`src/components/ui/cta-button.tsx`; variants `primary`, `outline`, `text`) for string labels. For submit buttons and custom children use `btn.primary` / `btn.secondary` / `btn.link` from `src/components/ui/section-heading.tsx` with the `cta` class and `<Arrow />`.
- **Section headings:** `SectionHeading` (eyebrow, heading, optional lede).
- **Forms:** `Field` and `inputClass` from `src/components/ui/field.tsx`: mono labels, 1px bordered transparent inputs, ink focus border.
- **Lists and stats:** ruled rows; stat and feature groups in columns split by dashed dividers.
- **Cards:** image, mono tag, `.h6` title, muted meta. No card background or border.
- **Closing call to action:** large statement left, description and action right (see `CtaBanner`).
- Keep primary actions visible and label them with a direct verb.

### Motion

- One ease, `cubic-bezier(.15, 1, .3, 1)` (`ease-site`, `--ease`, `EASE` / `siteEase`), and three durations: 0.2s for hovers and fades, 0.4s for panels and buttons, 0.8s for reveals and media.
- Scroll reveals use `Reveal` from `src/components/ui/motion.tsx`. New Framer Motion or GSAP code reads `EASE`, `DUR` and `STAGGER` from `src/lib/motion.ts`.
- Hovers change color or move an arrow; they never shift layout. Reduced-motion preferences are respected globally.

### Page patterns

- **Home:** Hero > How we work > Process > Proof > Services > Selected work > Client feedback > Closing call to action > Contact form.
- **Ad landing page:** hero with the call action > numbered steps > dark proof band > pricing > lead form > FAQ > closing call to action.
- **List page (case studies, blog):** header > featured item > cards or ruled rows.
- **Detail page:** back link > title > meta column > cover > reading column (max 46rem, `.prose`) > closing call to action.

## Avoid

- Generic AI claims and unsupported metrics.
- Decorative dashboards, fake product interfaces, and looping mockups.
- Glass effects, glow pools, grain, gradients, and grid overlays.
- Card boxes, pill buttons, icon chips, large rounded corners, and shadows.
- Terracotta used as a resting text or background color.
- Layout-shifting hover effects and low-contrast text.
