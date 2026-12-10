import type { Metadata } from "next";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Clapperboard,
  MapPin,
  MessagesSquare,
  ShieldCheck,
  UserPlus,
  Wrench,
  XCircle,
} from "lucide-react";
import { BOOKING_URL, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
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
    icon: MapPin,
    title: "We map your accounts",
    desc: "One per location, product line or audience you actually serve. Each gets its own angle, so nothing is a copy.",
  },
  {
    icon: UserPlus,
    title: "We set them up",
    desc: "Names, bios, branding and links, all clearly yours. Or we take over accounts you already have.",
  },
  {
    icon: Clapperboard,
    title: "We post every day",
    desc: "We turn your footage, photos and posts into short videos for each account. You approve each week's batch.",
  },
];

const INCLUDED = [
  { icon: Clapperboard, title: "Up to 30 posts a month", desc: "Per account, per platform. Short videos and carousels made from your own content." },
  { icon: CalendarClock, title: "Scheduling and captions", desc: "Written for each account's audience, posted at the right times." },
  { icon: MessagesSquare, title: "Comments and DMs watched", desc: "We flag leads and questions to you the same day." },
  { icon: Wrench, title: "Upkeep", desc: "Profile updates, platform changes and account health, handled." },
  { icon: BarChart3, title: "Monthly report", desc: "Views, followers and leads for every account in one page." },
  { icon: BadgeCheck, title: "Your accounts, always", desc: "You own every login. If you leave, the accounts and content stay with you." },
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
    <div className="pb-24 pt-36 sm:pt-40">
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
        <Reveal className="lg:col-span-7">
          <SectionHeading
            as="h1"
            size="lg"
            eyebrow="Multi-account social media management"
            title="One brand. Many accounts."
            flourish="All real, all yours."
            description="Sira sets up and runs a social account for each of your locations, product lines or audiences, and posts every day from your own content. $250 per account, per platform, per month."
          />
          <div data-reveal className="mt-9 flex flex-wrap gap-3">
            <a href="#get-started" className={btn.primary}>
              Get my account plan
            </a>
            <a href="#pricing" className={btn.secondary}>
              See pricing
            </a>
          </div>
          <p data-reveal className="mt-5 text-sm text-muted">
            No bots, no bought followers. Every account says it&apos;s you.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5">
          <div data-reveal className="rounded-4xl bg-deep p-6 shadow-card sm:p-7">
            <p className="eyebrow text-white/70">╱ Example plan, 5 accounts on 2 platforms</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {EXAMPLE_ACCOUNTS.map((a) => (
                <li key={a.handle} className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <span>
                    <span className="block font-mono text-sm text-white">{a.handle}</span>
                    <span className="block text-xs text-white/60">{a.note}</span>
                  </span>
                  <span className="text-right text-xs text-white/70">{a.platforms}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/75">
              <span className="font-semibold text-white">10 account-platforms:</span> about 300 posts a month,
              $2,500 a month.
            </p>
          </div>
        </Reveal>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto mt-28 max-w-7xl scroll-mt-28 px-6 sm:mt-36 sm:px-10 lg:px-16">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="You make the business." flourish="We run the accounts." />
        </Reveal>
        <Reveal className="mt-12 grid gap-4 md:grid-cols-3" stagger={0.08}>
          {STEPS.map((s, i) => (
            <div key={s.title} data-reveal className="rounded-4xl border border-divider bg-surface p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary-dark">
                  <s.icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-muted" aria-hidden="true">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Included */}
      <section className="mt-28 bg-deep py-24 sm:mt-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Included in every account"
              title="Posting more is the easy part."
              flourish="Running the accounts is the work."
            />
          </Reveal>
          <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {INCLUDED.map((h) => (
              <div key={h.title} data-reveal className="glass-dark rounded-4xl border border-white/10 p-6">
                <h.icon className="h-5 w-5 text-primary-light" strokeWidth={2.2} aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold text-white">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{h.desc}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-10">
            <div data-reveal className="rounded-4xl border border-white/10 p-6 sm:p-8">
              <p className="flex items-center gap-2 font-display text-base font-semibold text-white">
                <ShieldCheck className="h-5 w-5 text-primary-light" strokeWidth={2.2} aria-hidden="true" />
                What we never do
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {NEVER.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-sm text-white/75">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-white/60">
                Every account follows each platform&apos;s rules, and AI-made content is labeled where a platform asks
                for it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="mx-auto mt-28 grid max-w-7xl scroll-mt-28 items-start gap-12 px-6 sm:mt-36 sm:px-10 lg:grid-cols-12 lg:px-16"
      >
        <Reveal className="lg:col-span-6">
          <SectionHeading
            eyebrow="Pricing"
            title="Priced per account,"
            flourish="per platform."
            description="$250 a month for each account on each platform. $200 each from 20. Plans start at 4. No setup fee, no contract."
          />
          <div data-reveal className="mt-8 divide-y divide-divider rounded-4xl border border-divider bg-surface shadow-card">
            {EXAMPLES.map((x) => (
              <div key={x.who} className="flex items-center justify-between gap-4 px-6 py-4">
                <span>
                  <span className="block font-display text-sm font-semibold text-ink">{x.who}</span>
                  <span className="block text-xs text-muted">{x.setup}</span>
                </span>
                <span className="font-display text-xl font-bold text-ink">
                  {x.price}
                  <span className="ml-1 text-xs font-semibold text-muted">/mo</span>
                </span>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-2.5">
            {["Setup included", "Month to month, 30 days' notice", "You own every account and post"].map((x) => (
              <li key={x} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="lg:col-span-6">
          <div data-reveal>
            <PriceCalculator />
          </div>
        </Reveal>
      </section>

      {/* Form */}
      <section
        id="get-started"
        className="mx-auto mt-20 grid max-w-7xl scroll-mt-28 items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16"
      >
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="Get started"
            title="Get a free"
            flourish="account plan."
            description="Tell us about your brand. We'll send which accounts we'd run, on which platforms, and the monthly price."
          />
          <a
            data-reveal
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn.secondary} mt-8`}
          >
            Or book a 30-minute call
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
          </a>
        </Reveal>
        <Reveal className="lg:col-span-7">
          <div data-reveal>
            <SocialLeadForm />
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-28 max-w-3xl px-6 sm:mt-36 sm:px-10">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Questions brands" flourish="ask us." />
        </Reveal>
        <Reveal className="mt-10 divide-y divide-divider border-y border-divider" stagger={0.05}>
          {FAQ.map((f) => (
            <details key={f.q} data-reveal className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-ink">
                {f.q}
                <span className="text-primary-dark transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36 sm:px-10 lg:px-16">
        <Reveal>
          <div
            data-reveal
            className="flex flex-col items-start justify-between gap-6 rounded-4xl bg-deep p-8 sm:p-12 lg:flex-row lg:items-center"
          >
            <h2 className="font-display text-3xl font-bold tracking-tighter text-white sm:text-4xl">
              More accounts, more reach.
              <br />
              <span className="font-serif font-medium italic tracking-normal text-primary-light">
                None of it fake.
              </span>
            </h2>
            <a href="#get-started" className={btn.primary}>
              Get my account plan
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
