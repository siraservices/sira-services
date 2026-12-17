import type { Metadata } from "next";
import { BOOKING_URL, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaButton } from "@/components/ui/cta-button";
import { PriceCalculator } from "./PriceCalculator";
import { SocialLeadForm } from "./SocialLeadForm";

export const metadata: Metadata = buildMetadata({
  title: "Multi-Account Social Media Management",
  description:
    "Sira sets up and runs a branded social account for each location, product line or audience, each with its own content. $250 per account, per platform, per month. No setup fee.",
  path: "/multi-account-social",
});

const EXAMPLE_ACCOUNTS = [
  { handle: "@coastalfit", note: "Main brand", platforms: "TikTok, Instagram" },
  { handle: "@coastalfit.charlotte", note: "Charlotte location", platforms: "TikTok, Instagram" },
  { handle: "@coastalfit.raleigh", note: "Raleigh location", platforms: "TikTok, Instagram" },
  { handle: "@coastalfit.coaches", note: "Trainer tips", platforms: "TikTok, Instagram" },
  { handle: "@coastalfit.kids", note: "Kids classes", platforms: "TikTok, Instagram" },
];

const STEPS = [
  {
    title: "We map your accounts",
    desc: "One per location, product line or audience you actually serve. Each gets its own angle, so nothing is a copy.",
  },
  {
    title: "We set them up",
    desc: "Names, bios, branding and links, all clearly yours. Or we take over accounts you already have.",
  },
  {
    title: "We post every day",
    desc: "We turn your footage, photos and posts into short videos for each account. You approve each week's batch.",
  },
];

const INCLUDED = [
  { title: "Up to 30 posts a month", desc: "Per account, per platform. Short videos and carousels made from your own content." },
  { title: "Scheduling and captions", desc: "Written for each account's audience, posted at the right times." },
  { title: "Comments and DMs watched", desc: "We flag leads and questions to you the same day." },
  { title: "Upkeep", desc: "Profile updates, platform changes and account health, handled." },
  { title: "Monthly report", desc: "Views, followers and leads for every account in one page." },
  { title: "Your accounts, always", desc: "You own every login. If you leave, the accounts and content stay with you." },
];

const NEVER = [
  "Bought followers, likes or views",
  "Bots, engagement pods or fake reviews",
  "Accounts that hide who is behind them",
  "Reposting the same video across accounts to game reach",
];

const EXAMPLES = [
  { who: "Local business", setup: "2 accounts on 2 platforms", price: "$1,000" },
  { who: "Small brand", setup: "5 accounts on 2 platforms", price: "$2,500" },
  { who: "Multi-location brand", setup: "10 accounts on 4 platforms", price: "$8,000" },
];

const FAQ = [
  {
    q: "Is this a phone farm?",
    a: "No. Every account is openly yours, posts its own content and follows each platform's rules. We don't buy followers, run bots or fake engagement.",
  },
  {
    q: "Why more than one account?",
    a: "Each location, product line or audience gets content made for it, so more of your customers see posts that speak to them. More real accounts means more chances to reach people.",
  },
  {
    q: "Where does the content come from?",
    a: "Your footage, photos, reviews, blog posts and staff. We edit it with AI tools into short videos for each account. You approve every batch before it posts.",
  },
  {
    q: "How is the price worked out?",
    a: "$250 per account, per platform, per month, or $200 each from 20 account-platforms. Plans start at 4. No setup fee.",
  },
  {
    q: "Is there a contract?",
    a: "No. It's month to month. Cancel with 30 days' notice and you keep every account and post.",
  },
  {
    q: "Do you guarantee views?",
    a: "No one honest can. We guarantee the posting schedule and the work. The monthly report shows exactly what each account did.",
  },
];

export default function MultiAccountSocialPage() {
  return (
    <div>
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero: headline and actions left, example plan right */}
      <section className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-36">
        <div className="grid items-end gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              as="h1"
              size="lg"
              eyebrow="Multi-account social media management"
              title="One brand. Many accounts."
              flourish="All real, all yours."
              description="Sira sets up and runs a social account for each of your locations, product lines or audiences, and posts every day from your own content. $250 per account, per platform, per month."
            />
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <CtaButton href="#get-started" label="Get my account plan" />
              <CtaButton href="#pricing" variant="outline" label="See pricing" />
            </div>
            <p data-reveal className="p-s mt-5 max-w-xl text-text-muted">
              No bots, no bought followers. Every account says it&apos;s you.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div data-reveal className="rounded bg-deep p-6 text-white sm:p-7">
              <p className="label label-sq text-white/70">Example plan, 5 accounts on 2 platforms</p>
              <ul className="mt-5">
                {EXAMPLE_ACCOUNTS.map((a) => (
                  <li
                    key={a.handle}
                    className="flex items-baseline justify-between gap-3 border-t border-[color:var(--clr-border)] py-3"
                  >
                    <span>
                      <span className="block font-mono text-sm text-white">{a.handle}</span>
                      <span className="p-s block text-white/60">{a.note}</span>
                    </span>
                    <span className="p-s text-right text-white/70">{a.platforms}</span>
                  </li>
                ))}
              </ul>
              <p className="p-s border-t border-[color:var(--clr-border)] pt-4 text-white/75">
                <span className="text-white">10 account-platforms:</span> about 300 posts a month, $2,500 a month.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works: numbered rows */}
      <section id="how-it-works" className="section-pad scroll-mt-28 border-t border-divider">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="You make the business." flourish="We run the accounts." />
        </Reveal>
        <Reveal className="mt-12 border-b border-divider" stagger={0.08}>
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              className="grid gap-x-[var(--grid-gutter)] gap-y-2 border-t border-divider py-6 lg:grid-cols-12"
            >
              <p className="label text-text-muted lg:col-span-2" aria-hidden="true">
                0{i + 1}
              </p>
              <h3 className="h5 text-ink lg:col-span-4">{s.title}</h3>
              <p className="max-w-xl text-muted lg:col-span-5 lg:col-start-8">{s.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Included */}
      <section className="section-pad bg-deep text-white">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Included in every account"
            title="Posting more is the easy part."
            flourish="Running the accounts is the work."
          />
        </Reveal>
        <Reveal className="mt-12 grid gap-x-[var(--grid-gutter)] sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {INCLUDED.map((h) => (
            <div key={h.title} data-reveal className="border-t border-[color:var(--clr-border)] py-6">
              <h3 className="h6 text-white">{h.title}</h3>
              <p className="mt-3 max-w-sm text-white/65">{h.desc}</p>
            </div>
          ))}
        </Reveal>
        <Reveal className="mt-10">
          <div
            data-reveal
            className="grid gap-x-[var(--grid-gutter)] gap-y-6 border-t border-[color:var(--clr-border)] pt-8 lg:grid-cols-12"
          >
            <p className="label label-sq text-white/70 lg:col-span-4">What we never do</p>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="grid gap-x-[var(--grid-gutter)] sm:grid-cols-2">
                {NEVER.map((x) => (
                  <li key={x} className="border-t border-dashed border-[color:var(--clr-border)] py-3 text-white/75">
                    {x}
                  </li>
                ))}
              </ul>
              <p className="p-s mt-5 max-w-2xl text-white/60">
                Every account follows each platform&apos;s rules, and AI-made content is labeled where a platform asks
                for it.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section-pad scroll-mt-28">
        <div className="grid items-start gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Pricing"
              title="Priced per account,"
              flourish="per platform."
              description="$250 a month for each account on each platform. $200 each from 20. Plans start at 4. No setup fee, no contract."
            />
            <div data-reveal className="mt-10 border-b border-divider">
              {EXAMPLES.map((x) => (
                <div key={x.who} className="flex items-baseline justify-between gap-4 border-t border-divider py-4">
                  <span>
                    <span className="h6 block text-ink">{x.who}</span>
                    <span className="p-s mt-1 block text-muted">{x.setup}</span>
                  </span>
                  <span className="h5 text-ink">
                    {x.price}
                    <span className="label ml-1 text-text-muted">/mo</span>
                  </span>
                </div>
              ))}
            </div>
            <ul data-reveal className="label mt-6 flex flex-col gap-2 text-text-muted">
              {["Setup included", "Month to month, 30 days' notice", "You own every account and post"].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <div data-reveal>
              <PriceCalculator />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Form */}
      <section id="get-started" className="section-pad scroll-mt-28 border-t border-divider">
        <div className="grid items-start gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get started"
              title="Get a free"
              flourish="account plan."
              description="Tell us about your brand. We'll send which accounts we'd run, on which platforms, and the monthly price."
            />
            <div data-reveal className="mt-8">
              <CtaButton href={BOOKING_URL} external variant="outline" label="Or book a 30-minute call" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div data-reveal>
              <SocialLeadForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad border-t border-divider">
        <div className="grid gap-x-[var(--grid-gutter)] gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions brands" flourish="ask us." />
          </Reveal>
          <Reveal className="border-b border-divider lg:col-span-7 lg:col-start-6" stagger={0.05}>
            {FAQ.map((f) => (
              <details key={f.q} data-reveal className="group border-t border-divider py-5">
                <summary className="h6 flex cursor-pointer list-none items-center justify-between gap-4 text-ink transition-colors duration-[400ms] ease-site hover:text-primary">
                  {f.q}
                  <span
                    className="transition-transform duration-[400ms] ease-site group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-muted">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-divider px-[var(--grid-margin)] pb-[var(--section-y)] pt-[clamp(6rem,9vw+3.9rem,12rem)]">
        <Reveal className="flex flex-col gap-y-10 lg:flex-row lg:items-end lg:gap-x-[var(--grid-gutter)]">
          <div className="lg:w-2/3">
            <h2 data-reveal className="h1 text-ink">
              More accounts, more reach. None of it fake.
            </h2>
          </div>
          <div
            data-reveal
            className="border-t border-dashed border-divider pt-8 lg:w-1/3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-16"
          >
            <CtaButton href="#get-started" label="Get my account plan" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
