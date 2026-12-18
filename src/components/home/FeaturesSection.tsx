import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";

const FEATURES = [
  {
    number: "01",
    eyebrow: "Scope",
    title: "Start with one useful piece",
    body: "A focused prototype, one automated workflow, or a website with a clear job to do. The first milestone is small enough to evaluate on its own.",
  },
  {
    number: "02",
    eyebrow: "Delivery",
    title: "Build for the real environment",
    body: "We work with your data, systems, and constraints, then deliver something your team can run, understand, and maintain.",
  },
  {
    number: "03",
    eyebrow: "Working together",
    title: "Work directly with the engineer",
    body: "The person you meet is the person who builds. You get clear trade-offs, written next steps, and a candid answer when something is not a fit.",
  },
];

/** Three-up: a ruled intro, then three columns split by dashed dividers. */
export function FeaturesSection() {
  return (
    <section className="section-pad">
      <div className="rule mb-8 sm:mb-10" />
      <Reveal>
        <SectionHeading
          eyebrow="How we work"
          title="Clear scope. Real systems."
          flourish="Built together"
        />
      </Reveal>

      <Reveal className="mt-12 grid md:grid-cols-3 md:gap-x-12" stagger={0.08}>
        {FEATURES.map(({ number, eyebrow, title, body }, i) => (
          <article
            key={number}
            data-reveal
            className={`relative border-divider py-6 md:py-0 ${
              i > 0
                ? "border-t border-dashed md:border-t-0 md:before:absolute md:before:inset-y-0 md:before:-left-6 md:before:border-l md:before:border-dashed md:before:border-divider"
                : ""
            }`}
          >
            <p className="label label-caps text-text-muted">
              {number} / {eyebrow}
            </p>
            <h3 className="h5 mt-6 max-w-sm text-ink">{title}</h3>
            <p className="mt-3 max-w-md text-muted">{body}</p>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
