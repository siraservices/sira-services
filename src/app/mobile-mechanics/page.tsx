import type { Metadata } from "next";
import { BOOKING_URL, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
import { Arrow, CtaButton } from "@/components/ui/cta-button";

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
    title: "Keep your number",
    desc: "Your phone rings first, like it does today. If you don't pick up, the call forwards to Sira.",
  },
  {
    title: "Sira answers as your shop",
    desc: "It uses your shop name, services, prices and service area. We set all of that up with you on one call.",
  },
  {
    title: "You get the job by text",
    desc: "The booking goes on your calendar and a summary goes to your phone, with the caller's number so you can call back.",
  },
];

const HANDLES = [
  { title: "Quotes", desc: "Prices for your common jobs, read from the list you give us." },
  {
    title: "Booking",
    desc: "Open times from your calendar, with the address and vehicle saved to the appointment.",
  },
  {
    title: "Nights and weekends",
    desc: "After-hours calls get answered, and you decide which ones are worth a text right away.",
  },
  {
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
    <div>
      <JsonLd data={faqJsonLd(FAQ)} />

      {/* Hero: headline and call action left, example call right */}
      <section className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-36">
        <div className="grid items-end gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              as="h1"
              size="lg"
              eyebrow="Phone answering for mobile mechanics"
              title="Every call answered,"
              flourish="even when you're under a car."
              description="Sira picks up your shop's phone when you can't. It asks about the vehicle and the problem, gives a quote from your price list, and books the job on your calendar. You get a text with the details."
            />
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href={DEMO_PHONE_TEL} className={`cta ${btn.primary}`}>
                Call the demo: {DEMO_PHONE_DISPLAY}
                <Arrow />
              </a>
              <CtaButton href={BOOKING_URL} external variant="outline" label="Book a 30-minute setup call" />
            </div>
            <p data-reveal className="p-s mt-5 max-w-xl text-text-muted">
              Call it the way a customer would and ask to book a job. It takes about a minute.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div data-reveal className="rounded bg-deep p-6 text-white sm:p-7">
              <p className="label label-sq text-white/70">Example call, 7:42 pm</p>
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
                <span className="text-white">Text to you:</span> New job booked. 2015 Accord, no-start, Concord,
                tonight 8:30. Caller&apos;s number attached.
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
            title="Missed calls go to the next mechanic."
            flourish="Sira keeps them on the line."
          />
        </Reveal>
        <Reveal className="mt-12 grid gap-x-[var(--grid-gutter)] sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {HANDLES.map((f) => (
            <div key={f.title} data-reveal className="border-t border-[color:var(--clr-border)] py-6">
              <h3 className="h6 text-white">{f.title}</h3>
              <p className="mt-3 max-w-sm text-white/65">{f.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section-pad scroll-mt-28">
        <div className="grid items-start gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Pricing"
              title="Try it free"
              flourish="for a month."
              description="We set it up for you and you run it on real calls for 30 days. If it doesn't book jobs, cancel and you owe nothing."
            />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div data-reveal className="border-t border-divider pt-6">
              <p className="label text-text-muted">Sira phone answering</p>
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
                label="Book a 30-minute setup call"
                className="mt-8 w-full"
              />
              <p className="label mt-4 text-text-muted">Live within 48 hours of the call</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad border-t border-divider">
        <div className="grid gap-x-[var(--grid-gutter)] gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions shop owners" flourish="ask us." />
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
            <a href={DEMO_PHONE_TEL} className={`cta ${btn.primary}`}>
              Call {DEMO_PHONE_DISPLAY}
              <Arrow />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
