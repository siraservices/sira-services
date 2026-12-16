import { Layers, Activity, CalendarCheck } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";

const FEATURES = [
  {
    number: "01",
    eyebrow: "Scope",
    icon: Layers,
    title: "Start with one useful piece.",
    body: "A focused prototype, one automated workflow, or a website with a clear job to do. The first milestone is small enough to evaluate on its own.",
  },
  {
    number: "02",
    eyebrow: "Delivery",
    icon: Activity,
    title: "Build for the real environment.",
    body: "We work with your data, systems, and constraints, then deliver something your team can run, understand, and maintain.",
  },
  {
    number: "03",
    eyebrow: "Working together",
    icon: CalendarCheck,
    title: "Work directly with the engineer.",
    body: "The person you meet is the person who builds. You get clear trade-offs, written next steps, and a candid answer when something is not a fit.",
  },
];

export function FeaturesSection() {
  return (
    <section className="px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="Clear scope. Real systems."
            flourish="Built together."
          />
        </Reveal>

        <Reveal className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8" stagger={0.08}>
          {FEATURES.map(({ number, eyebrow, icon: Icon, title, body }) => (
            <article key={number} data-reveal className="border-t border-divider pt-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted">{number} / {eyebrow}</p>
                <Icon className="h-4 w-4 text-primary-dark" strokeWidth={1.7} aria-hidden="true" />
              </div>
              <h3 className="mt-7 max-w-xs font-display text-2xl font-medium leading-tight tracking-tight text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{body}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
