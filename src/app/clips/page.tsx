import type { Metadata } from "next";
import { BOOKING_URL, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaButton } from "@/components/ui/cta-button";
import { ToolkitForm } from "./ToolkitForm";

export const metadata: Metadata = buildMetadata({
  title: "Free Sira Clips Toolkit: Long Videos to Short Clips",
  description:
    "Free Windows toolkit that turns one long video into vertical, captioned, on-brand short clips. Describe them in plain English and Claude does the editing.",
  path: "/clips",
});

const STEPS = [
  { title: "Drop in a long video", desc: "Podcast, interview, webinar, Q&A or livestream. Any length." },
  { title: "Ask in plain English", desc: "“5 clips about our catering, 30–45 seconds, punchy hooks.”" },
  { title: "Claude does the editing", desc: "Transcribes, picks the moments, crops to vertical, adds captions and your branding." },
  { title: "Checked before you see it", desc: "Automatic QC on framing, audio, cuts and captions. Then post." },
];

const FEATURES = [
  { title: "Follows the speaker", desc: "The vertical crop tracks the speaker's face. Slides and screen shares get a clean full-frame layout instead." },
  { title: "Word-by-word captions", desc: "Bold captions that highlight each word as it's spoken. Most people watch on mute." },
  { title: "Your brand on every clip", desc: "Your fonts, colors and logo, saved once in a brand file. Several brands are supported." },
  { title: "Hook titles", desc: "A short on-screen hook for the first three seconds, written from what's actually said." },
  { title: "Social-ready audio", desc: "Leveled to platform loudness, so clips don't play too quiet next to everything else." },
  { title: "Built-in quality checks", desc: "Catches mid-word cuts, dead air, bad framing and the wrong size before anything ships." },
];

const REQUIREMENTS = [
  "Windows 10 or 11 PC with 16 GB RAM",
  "NVIDIA GPU recommended (it also runs on CPU, just slower)",
  "A paid Claude plan (Pro or Max) with Claude Code",
  "About 10 minutes for the one-time setup",
];

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. The toolkit is free to use for your own business. We make money when businesses would rather have us install it or run it for them.",
  },
  {
    q: "Do my videos get uploaded anywhere?",
    a: "No. Transcription, cropping, captions and rendering all run on your own PC. Only the transcript text goes to Claude so it can choose the clips.",
  },
  {
    q: "Does it work on a Mac?",
    a: "This version is built and tested for Windows. If you're on a Mac, book a call and we'll set you up.",
  },
  {
    q: "Can I use it to make clips for my clients?",
    a: "The free license covers your own business. If you want to use it for client work, email aira4development@gmail.com about a commercial license.",
  },
];

/** A flat stand-in for a finished vertical clip: hook title, speaker, captions. */
function PhoneMock({
  hook,
  words,
  active,
  className,
}: {
  hook: string;
  words: string[];
  active: number;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[9/16] w-full overflow-hidden rounded bg-deep ${className ?? ""}`}
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 top-[40%] mx-auto h-16 w-16 rounded-full bg-[#8a6a52] sm:h-20 sm:w-20" />
      <div className="absolute inset-x-0 top-[58%] mx-auto h-40 w-[80%] rounded-t-full bg-[#323232]" />
      <span className="absolute right-2.5 top-3 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[8px] tracking-wide text-ink">
        LOGO
      </span>
      <div className="absolute inset-x-3 top-9 text-center">
        <span className="inline bg-black px-1.5 py-0.5 text-[10px] leading-relaxed text-white [box-decoration-break:clone] sm:text-[11px]">
          {hook}
        </span>
      </div>
      <p className="absolute inset-x-2 bottom-[11%] text-center text-[13px] font-semibold uppercase text-white [text-shadow:0_0_3px_#000,0_0_3px_#000,0_0_3px_#000] sm:text-[15px]">
        {words.map((w, i) => (
          <span key={w + i} className={i === active ? "text-[#FFD400]" : undefined}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
    </div>
  );
}

const INSTALL_POINTS = [
  "Set up on your Windows PC",
  "Your brand kit: fonts, colors, logo, caption style",
  "Tuned on your own videos",
  "60-minute training for your team",
  "Optional ongoing support and updates",
];

const DONE_FOR_YOU_POINTS = [
  "Send a link, get clips back within 48 hours",
  "Hooks and moments chosen for your audience",
  "Every clip reviewed by a human before delivery",
  "Enough clips to post every day",
];

export default function ClipsPage() {
  return (
    <div>
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero: headline and actions left, sample clips right */}
      <section className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-36">
        <div className="grid items-end gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              as="h1"
              size="lg"
              eyebrow="Free toolkit · Windows"
              title="One long video. A week of clips."
              flourish="Edited by Claude, on your PC."
              description="Sira Clips turns your podcast, interview or webinar into vertical, captioned, on-brand shorts. Tell it what you want in plain English. It finds the moments, cuts them, adds captions and your branding, and checks every clip before you post."
            />
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <CtaButton href="#get" label="Get the free toolkit" />
              <CtaButton href="#install" variant="outline" label="Have us set it up" />
            </div>
            <p data-reveal className="label mt-5 text-text-muted">
              Free for your own business · No credit card · Your videos stay on your computer
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <div data-reveal className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <PhoneMock
                className="hidden sm:block"
                hook="Your catering leads go to voicemail"
                words={["NOBODY", "ANSWERS", "THE PHONE"]}
                active={1}
              />
              <PhoneMock hook="1 video = 7 days of posts" words={["REUSE", "EVERY", "VIDEO"]} active={2} />
              <PhoneMock hook="3 mistakes we see every week" words={["ANSWER", "EVERY", "LEAD"]} active={0} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works: numbered rows */}
      <section className="section-pad border-t border-divider">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="You describe it." flourish="Claude edits it." />
        </Reveal>
        <Reveal className="mt-12 border-b border-divider" stagger={0.08}>
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              className="grid gap-x-[var(--grid-gutter)] gap-y-2 border-t border-divider py-6 lg:grid-cols-12"
            >
              <p className="label text-text-muted lg:col-span-2">0{i + 1}</p>
              <h3 className="h5 text-ink lg:col-span-4">{s.title}</h3>
              <p className="max-w-xl text-muted lg:col-span-5 lg:col-start-8">{s.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Features */}
      <section className="section-pad bg-deep text-white">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="What's inside"
            title="The editing pipeline,"
            flourish="minus the editor's hours."
          />
        </Reveal>
        <Reveal className="mt-12 grid gap-x-[var(--grid-gutter)] sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {FEATURES.map((f) => (
            <div key={f.title} data-reveal className="border-t border-[color:var(--clr-border)] py-6">
              <h3 className="h6 text-white">{f.title}</h3>
              <p className="mt-3 max-w-sm text-white/65">{f.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Form + requirements */}
      <section id="get" className="section-pad scroll-mt-28">
        <div className="grid items-start gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get the toolkit"
              title="Free download,"
              flourish="sent to your inbox."
              description="Full toolkit and setup guide: the pipeline scripts, a one-click installer, brand templates and the Claude workflow."
            />
            <div data-reveal className="mt-10 border-t border-divider pt-6">
              <p className="label label-sq text-ink">What you&apos;ll need</p>
              <ul className="mt-5 border-b border-divider">
                {REQUIREMENTS.map((r) => (
                  <li key={r} className="border-t border-divider py-3 text-ink">
                    {r}
                  </li>
                ))}
              </ul>
              <p className="p-s mt-5 text-muted">
                Not technical, or no time? Pick &ldquo;Install it for my team&rdquo; in the form and we&apos;ll handle it.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div data-reveal>
              <ToolkitForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Upsell: two options split by a dashed divider */}
      <section id="install" className="section-pad scroll-mt-28 border-t border-divider">
        <Reveal>
          <SectionHeading
            eyebrow="Rather not DIY?"
            title="We'll set it up,"
            flourish="or run it for you."
            description="Sira is an AI automation studio run by a licensed engineer. Choose how much of the work you want off your plate."
          />
        </Reveal>
        <Reveal className="mt-12 grid lg:grid-cols-2 lg:gap-x-12" stagger={0.1}>
          <div data-reveal className="flex flex-col border-t border-divider py-8">
            <h3 className="h4 text-ink">Installed for your team</h3>
            <p className="mt-3 max-w-md text-muted">
              For teams that already have someone posting content. You own the system; we make it work on day one.
            </p>
            <ul className="mt-6 border-b border-divider">
              {INSTALL_POINTS.map((x) => (
                <li key={x} className="border-t border-divider py-3 text-ink">
                  {x}
                </li>
              ))}
            </ul>
            <CtaButton href={BOOKING_URL} external label="Book an install call" className="mt-8 self-start" />
          </div>
          <div
            data-reveal
            className="relative flex flex-col border-t border-divider py-8 lg:before:absolute lg:before:inset-y-0 lg:before:-left-6 lg:before:border-l lg:before:border-dashed lg:before:border-divider"
          >
            <h3 className="h4 text-ink">Done for you, every month</h3>
            <p className="mt-3 max-w-md text-muted">
              Send us your recordings. You get finished, on-brand clips back, ready to post, with a person reviewing every one.
            </p>
            <ul className="mt-6 border-b border-divider">
              {DONE_FOR_YOU_POINTS.map((x) => (
                <li key={x} className="border-t border-divider py-3 text-ink">
                  {x}
                </li>
              ))}
            </ul>
            <CtaButton
              href={BOOKING_URL}
              external
              variant="outline"
              label="Talk about done-for-you"
              className="mt-8 self-start"
            />
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="section-pad border-t border-divider">
        <div className="grid gap-x-[var(--grid-gutter)] gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions," flourish="answered." />
          </Reveal>
          <Reveal className="border-b border-divider lg:col-span-7 lg:col-start-6" stagger={0.05}>
            {FAQ.map((f) => (
              <details key={f.q} data-reveal className="group border-t border-divider py-5">
                <summary className="h6 flex cursor-pointer list-none items-center justify-between gap-4 text-ink transition-colors duration-[400ms] ease-site hover:text-primary">
                  {f.q}
                  <span className="transition-transform duration-[400ms] ease-site group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-muted">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
