import type { Metadata } from "next";
import { BOOKING_URL, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
import { Arrow, CtaButton } from "@/components/ui/cta-button";
import { ReceptionistLeadForm } from "./ReceptionistLeadForm";
import { DemoCallLink } from "./DemoCallLink";

export const metadata: Metadata = buildMetadata({
  title: "AI Receptionist for Small Businesses",
  description:
    "Sira's AI receptionist answers the calls you miss, books jobs on your calendar and texts you the details. Set up for you. $197 a month, first month free, no setup fee or contract.",
  path: "/ai-receptionist",
});

const DEMO_PHONE_DISPLAY = "(472) 236-8130";
const DEMO_PHONE_TEL = "tel:+14722368130";

const STEPS = [
  {
    title: "Keep your number",
    desc: "Your phone rings first, like it does today. If you don't pick up, the call forwards to Sira.",
  },
  {
    title: "We set it up for you",
    desc: "One 30-minute call: your business name, services, prices, hours and service area. No software to learn.",
  },
  {
    title: "You get every lead by text",
    desc: "The booking goes on your calendar and a summary goes to your phone, with the caller's number.",
  },
];

const HANDLES = [
  { title: "Booking", desc: "Offers open times from your calendar and books the appointment." },
  { title: "Lead details", desc: "Name, number, address and what they need, every time." },
  { title: "Nights and weekends", desc: "After-hours calls get answered instead of going to voicemail." },
  {
    title: "Calls it shouldn't take",
    desc: "If a caller asks for you, or it's an emergency, it takes a message and texts you right away.",
  },
];

const INCLUDED = [
  "First month free",
  "No setup fee and no contract",
  "Set up for you, live within 48 hours",
  "300 minutes of calls a month included",
  "Answers in English and Spanish",
];

const FAQ = [
  {
    q: "Does it sound like a robot?",
    a: `Call the demo line at ${DEMO_PHONE_DISPLAY} and judge for yourself. It tells callers it's an assistant for your business.`,
  },
  {
    q: "The demo answers for a mechanic. Will mine sound like that?",
    a: "No. The demo is set up for a mobile mechanic. Yours uses your business name, your services and your questions.",
  },
  {
    q: "Do I have to change my number?",
    a: "No. You keep your number and turn on call forwarding for the calls you miss.",
  },
  {
    q: "How is this different from AI receptionist apps?",
    a: "Apps hand you the setup. We do it for you, test it on real calls and adjust it in the first month.",
  },
  {
    q: "What happens after the free month?",
    a: "It's $197 a month, billed monthly. Cancel any time before then and you pay nothing.",
  },
];

const CALL = [
  { from: "caller", text: "Hi, my water heater is leaking. Can someone come out today?" },
  { from: "sira", text: "I can help with that. What's your address, and is the water spreading?" },
  { from: "caller", text: "It's 12 Oak Street in Concord. It's a small puddle." },
  { from: "sira", text: "Thanks. I have 2:00 or 4:30 today. Which works better?" },
] as const;

export default function AiReceptionistPage() {
  return (
    <div>
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero: headline and call action left, example call right */}
      <section className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-36">
        <div className="grid items-end gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              as="h1"
              size="lg"
              eyebrow="AI receptionist for small businesses"
              title="Every call answered,"
              flourish="even when you're on a job."
              description="Sira picks up the calls you miss, books the appointment on your calendar and texts you the details. We set it up for you in 48 hours. First month free."
            />
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <DemoCallLink href={DEMO_PHONE_TEL} className={`cta ${btn.primary}`}>
                Call the demo: {DEMO_PHONE_DISPLAY}
                <Arrow />
              </DemoCallLink>
              <CtaButton href="#get-started" variant="outline" label="Start my free month" />
            </div>
            <p data-reveal className="p-s mt-5 max-w-xl text-text-muted">
              The demo answers as a mobile mechanic&apos;s receptionist. Call it like a customer and ask to book.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div data-reveal className="rounded bg-deep p-6 text-white sm:p-7">
              <p className="label label-sq text-white/70">Example call, 1:12 pm</p>
              <div className="mt-5 flex flex-col gap-3">
                {CALL.map((m) => (
                  <p
                    key={m.text}
                    className={
                      m.from === "caller"
                        ? "p-s max-w-[88%] self-start rounded bg-white/10 px-4 py-3 text-white"
                        : "p-s max-w-[88%] self-end rounded bg-surface px-4 py-3 text-ink"
                    }
                  >
                    <span className="sr-only">{m.from === "caller" ? "Caller: " : "Sira: "}</span>
                    {m.text}
                  </p>
                ))}
              </div>
              <p className="p-s mt-5 border-t border-[color:var(--clr-border)] pt-4 text-white/75">
                <span className="text-white">Text to you:</span> New job booked. Leaking water heater, Concord, today
                2:00. Caller&apos;s number attached.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works: numbered rows */}
      <section className="section-pad border-t border-divider">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="Set up once." flourish="Answered every time." />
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

      {/* What it handles */}
      <section className="section-pad bg-deep text-white">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="What it handles"
            title="Missed calls go to your competitor."
            flourish="Sira keeps them on the line."
          />
        </Reveal>
        <Reveal className="mt-12 grid gap-x-[var(--grid-gutter)] sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {HANDLES.map((h) => (
            <div key={h.title} data-reveal className="border-t border-[color:var(--clr-border)] py-6">
              <h3 className="h6 text-white">{h.title}</h3>
              <p className="mt-3 max-w-sm text-white/65">{h.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Pricing + form */}
      <section id="get-started" className="section-pad scroll-mt-28">
        <div className="grid items-start gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Pricing"
              title="Try it free"
              flourish="for a month."
              description="We set it up and you run it on real calls for 30 days. If it doesn't book you work, cancel and you owe nothing."
            />
            <div data-reveal className="mt-10 border-t border-divider pt-6">
              <p className="label text-text-muted">Sira AI receptionist</p>
              <p className="h1 mt-4 text-ink">
                $197<span className="p-l ml-2 text-muted">a month</span>
              </p>
              <ul className="mt-8 border-b border-divider">
                {INCLUDED.map((x) => (
                  <li key={x} className="border-t border-divider py-3 text-ink">
                    {x}
                  </li>
                ))}
              </ul>
              <CtaButton
                href={BOOKING_URL}
                external
                variant="outline"
                label="Or book a 30-minute setup call"
                className="mt-8 w-full"
              />
              <p className="label mt-4 text-text-muted">Live within 48 hours of the call</p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div data-reveal>
              <ReceptionistLeadForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad border-t border-divider">
        <div className="grid gap-x-[var(--grid-gutter)] gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions owners" flourish="ask us." />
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
              Hear it answer a call before you decide.
            </h2>
          </div>
          <div
            data-reveal
            className="flex flex-col items-start gap-3 border-t border-dashed border-divider pt-8 lg:w-1/3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-16"
          >
            <DemoCallLink href={DEMO_PHONE_TEL} className={`cta ${btn.primary}`}>
              Call {DEMO_PHONE_DISPLAY}
              <Arrow />
            </DemoCallLink>
            <CtaButton href="#get-started" variant="outline" label="Start my free month" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
