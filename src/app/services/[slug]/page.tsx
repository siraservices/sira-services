import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  BOOKING_URL,
  DEFAULT_OG_IMAGE,
  SITE_URL,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { getFamily, getService, services, type ServiceCard } from "@/lib/services";
import { btn } from "@/components/ui/section-heading";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getService(params.slug);
  const path = `/services/${params.slug}`;

  if (!service) {
    return {
      title: "Service Not Found",
      description: "The service you are looking for does not exist.",
      alternates: { canonical: path },
    };
  }

  const title = service.seoTitle;
  const description = service.metaDescription;
  const image = service.image
    ? {
        url: `${SITE_URL}${service.image}`,
        width: 1600,
        height: 1000,
        alt: service.imageAlt ?? service.title,
      }
    : { ...DEFAULT_OG_IMAGE, url: `${SITE_URL}${DEFAULT_OG_IMAGE.url}` };

  return {
    title,
    description,
    keywords: service.keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "SIRA",
      type: "website",
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

/** Steps shown when an offer does not define its own. Mirrors /services. */
const DEFAULT_STEPS: ServiceCard[] = [
  { title: "Discovery", body: "A 30-minute call and a written read on fit, scope and price." },
  { title: "Strategy", body: "The approach, timeline, and the numbers that define success." },
  { title: "Build", body: "A first milestone on your real data, with weekly updates." },
  { title: "Deploy", body: "Shipped, monitored, documented, and handed over." },
];

const DEFAULT_PRICE = "Scoped on a free call";

const h2 = "font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl";

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getService(params.slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;
  const path = `/services/${service.slug}`;
  const family = getFamily(service.family);
  const steps = service.steps ?? DEFAULT_STEPS;

  const glance = [
    { label: "Format", value: service.format },
    { label: "You get", value: service.outcome },
    { label: "Led by", value: "A licensed engineer" },
    { label: "Price", value: service.price ?? DEFAULT_PRICE },
  ];

  // Same-family offers first, then the rest, so related links stay on topic.
  const others = services.filter((s) => s.slug !== service.slug);
  const related = [
    ...others.filter((s) => s.family === service.family),
    ...others.filter((s) => s.family !== service.family),
  ].slice(0, 3);

  return (
    <div className="pb-24 pt-36 sm:pt-40">
      <JsonLd
        data={serviceJsonLd({
          name: service.seoTitle,
          description: service.metaDescription,
          path,
        })}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path },
        ])}
      />
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <nav aria-label="Breadcrumb">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-muted">
            <li>
              <Link href="/services" className="transition-colors hover:text-primary-dark">
                Services
              </Link>
            </li>
            <li aria-hidden="true">╱</li>
            <li>
              <Link href={`/services#${family.slug}`} className="transition-colors hover:text-primary-dark">
                {family.title}
              </Link>
            </li>
            <li aria-hidden="true">╱</li>
            <li aria-current="page" className="text-primary-dark">
              {service.title}
            </li>
          </ol>
        </nav>

        {/* Hero: keyword H1, then the direct answer */}
        <header className="mt-8 max-w-4xl">
          <span className="flex h-11 w-11 items-center justify-center bg-primary/10 text-primary-dark">
            <Icon className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1] tracking-tighter text-ink text-balance sm:text-5xl lg:text-6xl">
            {service.h1}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text-body sm:text-xl">{service.answer}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={btn.primary}>
              Book a free call
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
            <Link href="/contact" className={btn.secondary}>
              Send a message
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </Link>
          </div>
        </header>

        {/* At a glance */}
        <dl className="mt-14 grid border-y border-divider sm:grid-cols-2 lg:grid-cols-4">
          {glance.map((item) => (
            <div
              key={item.label}
              className="border-b border-divider py-5 last:border-b-0 sm:px-6 sm:first:pl-0 sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:border-l lg:first:border-l-0"
            >
              <dt className="eyebrow text-muted">{item.label}</dt>
              <dd className="mt-2 font-display text-base font-semibold text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-16 lg:col-span-8">
            {/* Who it is for */}
            <section>
              <p className="eyebrow text-primary-dark">╱ Who it is for</p>
              <h2 className={`mt-3 ${h2}`}>This fits if one of these sounds familiar.</h2>
              <ul className="mt-6 divide-y divide-divider border-y border-divider">
                {service.audience.map((line, i) => (
                  <li key={line} className="flex gap-4 py-4">
                    <span aria-hidden="true" className="font-mono text-xs text-primary-dark">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="leading-relaxed text-text-body">{line}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* What you get */}
            <section>
              <p className="eyebrow text-primary-dark">╱ What you get</p>
              {service.deliverables ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.deliverables.map((card, i) => (
                    <div key={card.title} className="border border-divider bg-surface p-6">
                      <p className="font-mono text-xs text-primary-dark">{String(i + 1).padStart(2, "0")}</p>
                      <h2 className="mt-3 font-display text-lg font-bold tracking-tight text-ink">{card.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-text-body">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* How it runs */}
            <section>
              <p className="eyebrow text-primary-dark">╱ How it runs</p>
              <ol className="mt-6 divide-y divide-divider border-y border-divider">
                {steps.map((step, i) => (
                  <li key={step.title} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                    <p className="font-display text-3xl font-bold tracking-tighter text-primary/30 sm:col-span-2">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="font-display text-lg font-bold text-ink sm:col-span-3">{step.title}</h2>
                    <p className="text-sm leading-relaxed text-muted sm:col-span-7">{step.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Long-form detail */}
            <section>
              <p className="text-lg leading-relaxed text-text-body sm:text-xl">{service.intro}</p>
              <div className="mt-12 space-y-12">
                {service.sections.map((section) => (
                  <div key={section.heading}>
                    <h2 className={h2}>{section.heading}</h2>
                    {section.body.map((paragraph, i) => (
                      <p key={i} className="mt-4 leading-relaxed text-text-body">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {/* Proof */}
            {service.proof && (
              <section>
                <Link
                  href={service.proof.href}
                  className="group grid overflow-hidden border border-divider bg-surface transition-shadow hover:shadow-card sm:grid-cols-2"
                >
                  {service.proof.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={service.proof.image}
                      alt={service.proof.imageAlt ?? ""}
                      loading="lazy"
                      className="aspect-[16/10] h-full w-full object-cover"
                    />
                  )}
                  <div className={`flex flex-col justify-center p-6 sm:p-8 ${service.proof.image ? "" : "sm:col-span-2"}`}>
                    <p className="eyebrow text-primary-dark">╱ {service.proof.label}</p>
                    <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-ink group-hover:text-primary-dark sm:text-2xl">
                      {service.proof.title}
                    </h2>
                    <span className={`${btn.link} mt-5`}>
                      {service.proof.cta}
                      <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                  </div>
                </Link>
              </section>
            )}

            {/* FAQ */}
            <section>
              <h2 className={h2}>Frequently asked questions</h2>
              <div className="mt-6 divide-y divide-divider border-y border-divider">
                {service.faqs.map((faq) => (
                  <details key={faq.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-ink">
                      <h3>{faq.q}</h3>
                      <span aria-hidden="true" className="text-primary-dark transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-text-body">{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              {service.deliverables && (
                <section className="border border-divider bg-surface p-6">
                  <p className="eyebrow text-primary-dark">╱ What&apos;s included</p>
                  <ul className="mt-4 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-text-body">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section className="bg-deep p-6 text-white">
                <p className="eyebrow text-primary-light">╱ Price</p>
                <p className="mt-3 font-display text-lg font-bold tracking-tight">
                  {service.price ?? "Scoped on a free 30-minute call."}
                </p>
                <p className="mt-2 text-sm text-white/65">
                  You get a written read on fit, scope and price before any work starts.
                </p>
                <div className="mt-5 flex flex-col gap-2">
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={btn.primary}>
                    Book a free call
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                  </a>
                  <Link href="/contact" className={btn.secondaryDark}>
                    Send a message
                    <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                  </Link>
                </div>
              </section>
            </div>
          </aside>
        </div>

        {/* Related offers */}
        <section className="mt-24 border-t border-divider pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="eyebrow text-primary-dark">╱ Often comes next</p>
            <Link href="/services" className={btn.link}>
              All services
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="lift-on-hover group border border-divider bg-surface p-5 transition-shadow hover:shadow-card"
              >
                <r.icon className="h-5 w-5 text-primary-dark" strokeWidth={2.2} />
                <p className="mt-3 font-display text-base font-bold text-ink group-hover:text-primary-dark">{r.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">{r.shortDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
