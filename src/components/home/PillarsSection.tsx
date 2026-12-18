import { CountUp, Reveal } from "@/components/ui/motion";

/**
 * Three real numbers from delivered work. Keep these honest: each one
 * traces to a published case study or a client's own words.
 */
const PILLARS = [
  {
    eyebrow: "Real-time vision",
    value: 67,
    suffix: " FPS",
    text: "Sustained capture rate of the poker game-state pipeline, at 14 ms mean latency on a compact Intel NUC.",
    source: "Poker computer-vision case study",
  },
  {
    eyebrow: "In production",
    value: 93,
    suffix: "%",
    prefix: "~",
    text: "Where the email classifier for an industrial tools manufacturer stabilized, in the client's own words, across 10 business categories.",
    source: "Elliott Tool Technologies, client feedback",
  },
  {
    eyebrow: "Documented work",
    value: 7,
    suffix: "",
    text: "Published case studies across computer vision, AI image detection, LLM automation, and small-business websites.",
    source: "sira.services/case-studies",
  },
];

/** Stats: a ruled row of three numbers split by dashed dividers. */
export function PillarsSection() {
  return (
    <section className="section-pad">
      <div className="rule mb-4 sm:mb-6" />
      <Reveal className="grid lg:grid-cols-3" stagger={0.08}>
        {PILLARS.map((p, i) => (
          <div
            key={p.eyebrow}
            data-reveal
            className={`border-dashed border-divider py-6 lg:py-4 lg:pr-[var(--grid-gutter)] ${
              i > 0 ? "border-t lg:border-l lg:border-t-0 lg:pl-[var(--grid-gutter)]" : ""
            }`}
          >
            <p className="h1 text-ink">
              <CountUp end={p.value} suffix={p.suffix} prefix={p.prefix} />
            </p>
            <p className="label label-caps mt-6 text-ink">{p.eyebrow}</p>
            <p className="p-s mt-3 max-w-sm text-muted">{p.text}</p>
            <p className="label mt-4 text-text-dim">{p.source}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
