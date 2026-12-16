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

export function ProtocolSection() {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="The protocol"
            title="Three steps."
            flourish="No surprises."
            description="The same path whether the project is a vision model, an inbox automation, or a Shopify store."
          />
        </Reveal>

        <div className="mt-14 divide-y divide-divider border-y border-divider">
          {STEPS.map((s) => (
            <article
              key={s.n}
              className="grid gap-8 py-8 sm:py-10 lg:grid-cols-5 lg:gap-12"
            >
              <div className="lg:col-span-3">
                <p className="font-display text-5xl font-bold tracking-tighter text-primary/25 sm:text-6xl">{s.n}</p>
                <p className="eyebrow mt-4 text-primary-dark">╱ {s.eyebrow}</p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{s.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="border-l border-divider py-1 pl-3 font-mono text-[11px] text-muted"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl border border-divider object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
