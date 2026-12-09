import type { Metadata } from "next";
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageSquareText,
  Moon,
  Phone,
  PhoneForwarded,
  Settings2,
  UserRound,
} from "lucide-react";
import { BOOKING_URL, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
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
    icon: PhoneForwarded,
    title: "Keep your number",
    desc: "Your phone rings first, like it does today. If you don't pick up, the call forwards to Sira.",
  },
  {
    icon: Settings2,
    title: "We set it up for you",
    desc: "One 30-minute call: your business name, services, prices, hours and service area. No software to learn.",
  },
  {
    icon: MessageSquareText,
    title: "You get every lead by text",
    desc: "The booking goes on your calendar and a summary goes to your phone, with the caller's number.",
  },
];

const HANDLES = [
  { icon: CalendarCheck, title: "Booking", desc: "Offers open times from your calendar and books the appointment." },
  { icon: UserRound, title: "Lead details", desc: "Name, number, address and what they need, every time." },
  { icon: Moon, title: "Nights and weekends", desc: "After-hours calls get answered instead of going to voicemail." },
  {
    icon: Phone,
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
    <div className="pb-24 pt-36 sm:pt-40">
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
        <Reveal className="lg:col-span-7">
          <SectionHeading
            as="h1"
            size="lg"
            eyebrow="AI receptionist for small businesses"
            title="Every call answered,"
            flourish="even when you're on a job."
            description="Sira picks up the calls you miss, books the appointment on your calendar and texts you the details. We set it up for you in 48 hours. First month free."
          />
          <div data-reveal className="mt-9 flex flex-wrap gap-3">
            <DemoCallLink href={DEMO_PHONE_TEL} className={btn.primary}>
              <Phone className="h-4 w-4" strokeWidth={2.4} />
              Call the demo: {DEMO_PHONE_DISPLAY}
            </DemoCallLink>
            <a href="#get-started" className={btn.secondary}>
              Start my free month
            </a>
          </div>
          <p data-reveal className="mt-5 text-sm text-muted">
            The demo answers as a mobile mechanic&apos;s receptionist. Call it like a customer and ask to book.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5">
          <div data-reveal className="rounded-4xl bg-deep p-6 shadow-card sm:p-7">
            <p className="eyebrow text-white/70">╱ Example call, 1:12 pm</p>
            <div className="mt-5 flex flex-col gap-3">
              {CALL.map((m) => (
                <p
                  key={m.text}
                  className={
                    m.from === "caller"
                      ? "max-w-[88%] self-start rounded-2xl bg-white/10 px-4 py-3 text-sm leading-relaxed text-white"
                      : "max-w-[88%] self-end rounded-2xl bg-surface px-4 py-3 text-sm leading-relaxed text-ink"
                  }
                >
                  <span className="sr-only">{m.from === "caller" ? "Caller: " : "Sira: "}</span>
                  {m.text}
                </p>
              ))}
            </div>
            <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/75">
              <span className="font-semibold text-white">Text to you:</span> New job booked. Leaking water heater,
              Concord, today 2:00. Caller&apos;s number attached.
            </p>
          </div>
        </Reveal>
      </section>

      {/* How it works */}
      <section className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36 sm:px-10 lg:px-16">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="Set up once." flourish="Answered every time." />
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

      {/* What it handles */}
      <section className="mt-28 bg-deep py-24 sm:mt-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="What it handles"
              title="Missed calls go to your competitor."
              flourish="Sira keeps them on the line."
            />
          </Reveal>
          <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
            {HANDLES.map((h) => (
              <div key={h.title} data-reveal className="glass-dark rounded-4xl border border-white/10 p-6">
                <h.icon className="h-5 w-5 text-primary-light" strokeWidth={2.2} aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold text-white">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{h.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pricing + form */}
      <section
        id="get-started"
        className="mx-auto mt-28 grid max-w-7xl scroll-mt-28 items-start gap-12 px-6 sm:mt-36 sm:px-10 lg:grid-cols-12 lg:px-16"
      >
        <Reveal className="lg:col-span-6">
          <SectionHeading
            eyebrow="Pricing"
            title="Try it free"
            flourish="for a month."
            description="We set it up and you run it on real calls for 30 days. If it doesn't book you work, cancel and you owe nothing."
          />
          <div data-reveal className="mt-8 rounded-4xl border border-divider bg-surface p-8 shadow-card">
            <p className="font-display text-sm font-semibold text-muted">Sira AI receptionist</p>
            <p className="mt-2 font-display text-5xl font-bold tracking-tighter text-ink">
              $197<span className="ml-1 text-lg font-semibold tracking-normal text-muted">a month</span>
            </p>
            <ul className="mt-6 space-y-2.5">
              {INCLUDED.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn.secondary} mt-8 w-full`}
            >
              Or book a 30-minute setup call
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
              <Clock className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
              Live within 48 hours of the call
            </p>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6">
          <div data-reveal>
            <ReceptionistLeadForm />
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-28 max-w-3xl px-6 sm:mt-36 sm:px-10">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Questions owners" flourish="ask us." />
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
              Hear it answer a call
              <br />
              <span className="font-serif font-medium italic tracking-normal text-primary-light">
                before you decide.
              </span>
            </h2>
            <div className="flex flex-wrap gap-3">
              <DemoCallLink href={DEMO_PHONE_TEL} className={btn.primary}>
                <Phone className="h-4 w-4" strokeWidth={2.4} />
                Call {DEMO_PHONE_DISPLAY}
              </DemoCallLink>
              <a href="#get-started" className={btn.secondary}>
                Start my free month
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
