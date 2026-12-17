import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";

type Testimonial = {
  name: string;
  role: string | null;
  quote: string;
};

// Real client feedback, quoted as given. Most relevant proof first: a measured
// AI result, then AI/analysis work, then website and working-relationship feedback.
const featured: Testimonial = {
  name: "Lauren",
  role: "Elliott Tool Technologies",
  quote:
    "Sira did a great job on our project. They built and deployed an email classifier that stabilized around 92–93% accuracy, and throughout the process they were extremely communicative and collaborative with our team. They did a great job explaining technical decisions, trade-offs, testing results, and next steps in a way that was easy for non-technical stakeholders to follow, which made the entire build and stabilization period run much smoother. We learned a lot from working with them and I'd absolutely recommend them for similar projects.",
};

const testimonials: Testimonial[] = [
  {
    name: "Vladimir M.",
    role: "AI-generated image detection",
    quote:
      "I hired them for a small project, and I couldn't be happier! Very professional approach, excellent.",
  },
  {
    name: "Jesse Batt",
    role: "Owner, Performance Meal Prep",
    quote:
      "Amazing experience! Super fast at addressing issues. Always making suggestions to better our site. Would 100% recommend",
  },
  {
    name: "Daniel",
    role: null,
    quote:
      "Very polite and professional. Asked great qualifying questions and we were able to dial in on the analysis that suited the project best. I would recommend their services and look forward to working with them in the future.",
  },
  {
    name: "Kerry Johnson",
    role: null,
    quote:
      "A young vibrant individual who enjoys their work. Great communication, punctual and eager to learn.",
  },
];

function Attribution({ t }: { t: Testimonial }) {
  return (
    <figcaption className="label mt-6 space-y-1">
      <span className="block text-ink">{t.name}</span>
      {t.role !== null && <span className="block text-text-muted">{t.role}</span>}
    </figcaption>
  );
}

/** One large quote, then the shorter ones in a row split by dashed dividers. */
export function TestimonialsSection() {
  return (
    <section className="section-pad">
      <Reveal>
        <SectionHeading
          eyebrow="Client feedback"
          title="What clients say"
          flourish="after the project ships."
        />
      </Reveal>

      <Reveal className="mt-14 border-t border-divider pt-10">
        <figure data-reveal className="max-w-6xl">
          <blockquote className="h5 text-ink">&ldquo;{featured.quote}&rdquo;</blockquote>
          <Attribution t={featured} />
        </figure>
      </Reveal>

      <Reveal
        className="mt-14 grid border-t border-divider sm:grid-cols-2 lg:grid-cols-4"
        stagger={0.08}
      >
        {testimonials.map((t, i) => (
          <figure
            key={t.name}
            data-reveal
            className={`flex flex-col justify-between border-dashed border-divider py-8 lg:pr-[var(--grid-gutter)] ${
              i > 0 ? "border-t sm:border-t-0 lg:border-l lg:pl-[var(--grid-gutter)]" : ""
            } ${i % 2 === 1 ? "sm:border-l sm:pl-[var(--grid-gutter)]" : "sm:pr-[var(--grid-gutter)]"} ${
              i > 1 ? "sm:max-lg:border-t" : ""
            }`}
          >
            <blockquote className="text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
            <Attribution t={t} />
          </figure>
        ))}
      </Reveal>
    </section>
  );
}
