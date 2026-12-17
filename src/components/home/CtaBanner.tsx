import { QualificationIntake } from "@/components/home/QualificationIntake";
import { Reveal } from "@/components/ui/motion";

/** Closing call to action: large statement left, label and button right. */
export function CtaBanner() {
  return (
    <section className="border-t border-divider px-[var(--grid-margin)] pb-[var(--section-y)] pt-[clamp(6rem,9vw+3.9rem,12rem)]">
      <Reveal className="flex flex-col gap-y-10 lg:flex-row lg:items-end lg:gap-x-[var(--grid-gutter)]">
        <div className="lg:w-2/3">
          <p data-reveal className="label label-sq text-ink">Two minutes</p>
          <h2 data-reveal className="h1 mt-6 text-ink">
            Not sure your project is a fit? Get an honest read first.
          </h2>
        </div>
        <div
          data-reveal
          className="border-t border-dashed border-divider pt-8 lg:w-1/3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-16"
        >
          <p className="max-w-sm text-muted">
            Answer six short questions about your data, timeline, and goals. You get a straight
            answer on fit before anyone schedules a call.
          </p>
          <div className="mt-6">
            <QualificationIntake variant="banner" buttonText="Check project fit" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
