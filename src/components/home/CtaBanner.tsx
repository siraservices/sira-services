import { QualificationIntake } from "@/components/home/QualificationIntake";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";

export function CtaBanner() {
  return (
    <section className="px-6 pb-8 sm:px-10 lg:px-16">
      <Reveal className="mx-auto max-w-7xl border-y border-divider px-6 py-16 text-center sm:px-12 sm:py-20">
        <div>
          <SectionHeading
            align="center"
            eyebrow="Two minutes"
            title="Not sure your project is a fit?"
            flourish="Get an honest read first."
            description="Answer six short questions about your data, timeline, and goals. You get a straight answer on fit before anyone schedules a call."
          />
          <div data-reveal className="mt-10 flex justify-center">
            <QualificationIntake variant="banner" buttonText="Check project fit" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
