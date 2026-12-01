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
  Receipt,
  Wrench,
} from "lucide-react";
import { BOOKING_URL, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";

export const metadata: Metadata = buildMetadata({
  title: "AI Phone Answering for Mobile Mechanics",
  description:
    "Sira answers your shop's missed calls, quotes from your price list and books jobs on your calendar. $197 a month, first month free, no setup fee or contract.",
  path: "/mobile-mechanics",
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
    icon: Wrench,
    title: "Sira answers as your shop",
    desc: "It uses your shop name, services, prices and service area. We set all of that up with you on one call.",
  },
  {
    icon: MessageSquareText,
    title: "You get the job by text",
    desc: "The booking goes on your calendar and a summary goes to your phone, with the caller's number so you can call back.",
  },
];

const HANDLES = [
  { icon: Receipt, title: "Quotes", desc: "Prices for your common jobs, read from the list you give us." },
  {
    icon: CalendarCheck,
    title: "Booking",
    desc: "Open times from your calendar, with the address and vehicle saved to the appointment.",
  },
  {
    icon: Moon,
    title: "Nights and weekends",
    desc: "After-hours calls get answered, and you decide which ones are worth a text right away.",
  },
  {
    icon: Phone,
    title: "Calls it shouldn't take",
    desc: "If a caller asks for you, or the job isn't on your list, it takes a message and texts you.",
  },
];

const INCLUDED = [
  "First month free",
  "No setup fee and no contract",
  "300 minutes of calls a month included",
  "Set up for you within 48 hours of our call",
];

const FAQ = [
  {
    q: "Does it sound like a robot?",
    a: `Call the demo line at ${DEMO_PHONE_DISPLAY} and judge for yourself. It tells callers it's an assistant for your shop.`,
  },
  {
    q: "Do I have to change my number?",
    a: "No. You keep your number and turn on call forwarding for the calls you miss.",
  },
  {
    q: "What if it gets a quote wrong?",
    a: "It only quotes jobs on the price list you approve. For anything else it takes the details and tells the caller you'll confirm the price.",
  },
  {
    q: "What happens after the free month?",
    a: "It's $197 a month, billed monthly. You can cancel any time before then and pay nothing.",
  },
];

const CALL = [
  { from: "caller", text: "My car won't start. Can someone come out tonight?" },
  { from: "sira", text: "We can help with that. What's the year, make and model, and where is the car parked?" },
  { from: "caller", text: "2015 Honda Accord, in my driveway in Concord." },
  { from: "sira", text: "Got it. I have 8:30 tonight or 9:00 tomorrow morning. Which works better?" },
] as const;

export default function MobileMechanicsPage() {
  return (
    <div className="pb-24 pt-36 sm:pt-40">
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
        <Reveal className="lg:col-span-7">
          <SectionHeading
            as="h1"
            size="lg"
            eyebrow="Phone answering for mobile mechanics"
            title="Every call answered,"
            flourish="even when you're under a car."
            description="Sira picks up your shop's phone when you can't. It asks about the vehicle and the problem, gives a quote from your price list, and books the job on your calendar. You get a text with the details."
          />
          <div data-reveal className="mt-9 flex flex-wrap gap-3">
            <a href={DEMO_PHONE_TEL} className={btn.primary}>
              <Phone className="h-4 w-4" strokeWidth={2.4} />
              Call the demo: {DEMO_PHONE_DISPLAY}
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={btn.secondary}>
              Book a 30-minute setup call
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
          </div>
          <p data-reveal className="mt-5 text-sm text-muted">
            Call it the way a customer would and ask to book a job. It takes about a minute.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5">
          <div data-reveal className="rounded-4xl bg-deep p-6 shadow-card sm:p-7">
            <p className="eyebrow text-white/70">╱ Example call, 7:42 pm</p>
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
              <span className="font-semibold text-white">Text to you:</span> New job booked. 2015 Accord, no-start,
              Concord, tonight 8:30. Caller&apos;s number attached.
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
              title="Missed calls go to the next mechanic."
              flourish="Sira keeps them on the line."
            />
          </Reveal>
          <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
            {HANDLES.map((f) => (
              <div key={f.title} data-reveal className="glass-dark rounded-4xl border border-white/10 p-6">
                <f.icon className="h-5 w-5 text-primary-light" strokeWidth={2.2} aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{f.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="mx-auto mt-28 grid max-w-7xl scroll-mt-28 items-center gap-12 px-6 sm:mt-36 sm:px-10 lg:grid-cols-12 lg:px-16"
      >
        <Reveal className="lg:col-span-6">
          <SectionHeading
            eyebrow="Pricing"
            title="Try it free"
            flourish="for a month."
            description="We set it up for you and you run it on real calls for 30 days. If it doesn't book jobs, cancel and you owe nothing."
          />
        </Reveal>
        <Reveal className="lg:col-span-6">
          <div data-reveal className="rounded-4xl border border-divider bg-surface p-8 shadow-card">
            <p className="font-display text-sm font-semibold text-muted">Sira phone answering</p>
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
              className={`${btn.primary} mt-8 w-full`}
            >
              Book a 30-minute setup call
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
              <Clock className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
              Live within 48 hours of the call
            </p>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-28 max-w-3xl px-6 sm:mt-36 sm:px-10">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Questions shop owners" flourish="ask us." />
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
            <a href={DEMO_PHONE_TEL} className={btn.primary}>
              <Phone className="h-4 w-4" strokeWidth={2.4} />
              Call {DEMO_PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
