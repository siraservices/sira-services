import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  {
    n: "01",
    eyebrow: "Discovery",
    title: "A 30-minute call and a written read on fit.",
    body: "You bring the problem and whatever data exists. We ask the awkward questions early: what the output has to look like, who uses it, and what 'good enough' means. You leave with a next step, even if that step is 'don't build this'.",
    points: ["Free, no obligation", "Honest go / no-go", "Scope and price for a first milestone"],
    image: "/images/case-studies/ai-generated-image-detection-insurance-claims.jpg",
    alt: "AI image detection score panel from a delivered proof of concept",
  },
  {
    n: "02",
    eyebrow: "Build",
    title: "A first milestone on your real data, in weeks.",
    body: "A prototype on your footage, one automated workflow, or a site you can click through. Progress lands in your inbox weekly with the numbers, not just screenshots.",
    points: ["Weekly written updates", "Evaluation on held-out data", "You keep the code and the repo"],
    image: "/images/case-studies/real-time-poker-computer-vision.jpg",
    alt: "Real-time poker capture pipeline running at 67 FPS",
  },
  {
    n: "03",
    eyebrow: "Deploy",
    title: "Shipped, monitored, and handed over.",
    body: "Deployed as a service your team can run: Docker, cloud, monitoring, a runbook, and a session to walk through it. For websites, this is where the monthly care plan starts.",
    points: ["Runbook and handover docs", "Monitoring and alerts", "Optional care plan after launch"],
    image: "/images/case-studies/ai-email-classification-industrial-manufacturer.jpg",
    alt: "Email classification system in production, 10 categories with confidence scores",
  },
];

/** Numbered list: one ruled row per step, with the project visual at the end. */
export function ProtocolSection() {
  return (
    <section className="section-pad">
      <Reveal>
        <SectionHeading
          eyebrow="The protocol"
          title="Three steps."
          flourish="No surprises."
          description="The same path whether the project is a vision model, an inbox automation, or a Shopify store."
        />
      </Reveal>

      <ol className="mt-14 border-b border-divider">
        {STEPS.map((s) => (
          <li
            key={s.n}
            className="grid gap-x-[var(--grid-gutter)] gap-y-5 border-t border-divider py-8 lg:grid-cols-12 lg:py-10"
          >
            <p className="label text-text-muted lg:col-span-1">{s.n}</p>
            <div className="lg:col-span-4">
              <p className="label label-sq text-ink">{s.eyebrow}</p>
              <h3 className="h5 mt-4 text-ink">{s.title}</h3>
            </div>
            <div className="lg:col-span-4">
              <p className="text-muted">{s.body}</p>
              <ul className="mt-6 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="label border-l border-divider pl-3 text-text-muted">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image}
                alt={s.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded object-cover"
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
