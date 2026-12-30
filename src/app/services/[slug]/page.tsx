import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
import { Arrow, CtaButton } from "@/components/ui/cta-button";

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

/** One ruled section: label (and optional heading) left, content right. */
function Block({
  label,
  title,
  children,
}: {
  label: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-x-[var(--grid-gutter)] gap-y-8 border-t border-divider py-[var(--section-y)] lg:grid-cols-12">
      <div className="lg:col-span-4">
        {title ? (
          <>
            <p className="label label-sq text-ink">{label}</p>
            <h2 className="h4 mt-5 max-w-md text-ink">{title}</h2>
          </>
        ) : (
          <h2 className="label label-sq text-ink">{label}</h2>
        )}
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getService(params.slug);

  if (!service) {
    notFound();
  }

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

  const crumb = "transition-colors duration-[400ms] ease-site hover:text-primary";
  const buttons = service.cta ? (
    <>
      <CtaButton href={service.cta.href} label={service.cta.label} />
      <CtaButton href={BOOKING_URL} external label="Book a free call" variant="outline" />
    </>
  ) : (
    <>
      <CtaButton href={BOOKING_URL} external label="Book a free call" />
      <CtaButton href="/contact" label="Send a message" variant="outline" />
    </>
  );
  const featureList = (
    <ul className="grid gap-x-[var(--grid-gutter)] border-b border-divider sm:grid-cols-2">
      {service.features.map((feature) => (
        <li key={feature} className="border-t border-divider py-4 text-ink">
          {feature}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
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
      <div className="px-[var(--grid-margin)] pt-32 lg:pt-40">
        <nav aria-label="Breadcrumb">
          <ol className="label flex flex-wrap items-center gap-2 text-text-muted">
            <li>
              <Link href="/services" className={crumb}>
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/services#${family.slug}`} className={crumb}>
                {family.title}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {service.title}
            </li>
          </ol>
        </nav>

        {/* Hero: keyword H1, then the direct answer */}
        <header className="mt-10 pb-[var(--section-y)]">
          <h1 className="h1 max-w-5xl text-ink text-balance">{service.h1}</h1>
          <p className="p-l mt-8 max-w-3xl text-muted">{service.answer}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {buttons}
          </div>
        </header>

        {/* At a glance */}
        <div className="rule" aria-hidden="true" />
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
          {glance.map((item, i) => (
            <div
              key={item.label}
              className={[
                "border-dashed border-divider py-6 sm:pr-6",
                i > 0 && "max-sm:border-t",
                i > 1 && "sm:max-lg:border-t",
                i % 2 === 1 && "sm:border-l sm:pl-6",
                i === 2 && "lg:border-l lg:pl-6",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <dt className="label text-text-muted">{item.label}</dt>
              <dd className="h6 mt-4 text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* Who it is for */}
        <Block label="Who it is for" title="This fits if one of these sounds familiar">
          <ul className="border-b border-divider">
            {service.audience.map((line, i) => (
              <li key={line} className="flex gap-6 border-t border-divider py-5">
                <span aria-hidden="true" className="label pt-1 text-text-muted">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-ink">{line}</span>
              </li>
            ))}
          </ul>
        </Block>

        {/* What you get */}
        <Block label="What you get">
          {service.deliverables ? (
            <ol className="border-b border-divider">
              {service.deliverables.map((card, i) => (
                <li
                  key={card.title}
                  className="grid gap-x-[var(--grid-gutter)] gap-y-2 border-t border-divider py-6 sm:grid-cols-8"
                >
                  <p className="label pt-1 text-text-muted sm:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="h6 text-ink sm:col-span-3">{card.title}</h3>
                  <p className="text-muted sm:col-span-4">{card.body}</p>
                </li>
              ))}
            </ol>
          ) : (
            featureList
          )}
        </Block>

        {/* What's included */}
        {service.deliverables && <Block label="What's included">{featureList}</Block>}

        {/* How it runs */}
        <Block label="How it runs">
          <ol className="border-b border-divider">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid gap-x-[var(--grid-gutter)] gap-y-2 border-t border-divider py-6 sm:grid-cols-8"
              >
                <p className="label pt-1 text-text-muted sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="h5 text-ink sm:col-span-3">{step.title}</h3>
                <p className="text-muted sm:col-span-4">{step.body}</p>
              </li>
            ))}
          </ol>
        </Block>

        {/* Long-form detail */}
        <section className="border-t border-divider py-[var(--section-y)]">
          <div className="grid gap-x-[var(--grid-gutter)] lg:grid-cols-12">
            <p className="p-l text-ink lg:col-span-8 lg:col-start-5">{service.intro}</p>
          </div>
          <div className="mt-14">
            {service.sections.map((section) => (
              <div
                key={section.heading}
                className="grid gap-x-[var(--grid-gutter)] gap-y-4 border-t border-divider py-8 lg:grid-cols-12 lg:py-10"
              >
                <h2 className="h5 text-ink lg:col-span-4">{section.heading}</h2>
                <div className="space-y-4 lg:col-span-8">
                  {section.body.map((paragraph, i) => (
                    <p key={i} className="text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Proof */}
        {service.proof && (
          <section className="border-t border-divider py-[var(--section-y)]">
            <Link
              href={service.proof.href}
              className="cta group grid items-end gap-x-[var(--grid-gutter)] gap-y-8 text-ink transition-colors duration-[400ms] ease-site hover:text-primary lg:grid-cols-12"
            >
              <div className={service.proof.image ? "lg:col-span-5" : "lg:col-span-12"}>
                <p className="label label-sq text-ink">{service.proof.label}</p>
                <h2 className="h4 mt-5">{service.proof.title}</h2>
                <span className="label mt-8 inline-flex items-center gap-2 border-b border-current pb-1">
                  {service.proof.cta}
                  <Arrow />
                </span>
              </div>
              {service.proof.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={service.proof.image}
                  alt={service.proof.imageAlt ?? ""}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded object-cover lg:col-span-7"
                />
              )}
            </Link>
          </section>
        )}

        {/* FAQ */}
        <section className="grid gap-x-[var(--grid-gutter)] gap-y-8 border-t border-divider py-[var(--section-y)] lg:grid-cols-12">
          <h2 className="h4 text-ink lg:col-span-4">Frequently asked questions</h2>
          <div className="border-b border-divider lg:col-span-8">
            {service.faqs.map((faq) => (
              <details key={faq.q} className="group border-t border-divider py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-ink transition-colors duration-[400ms] ease-site hover:text-primary [&::-webkit-details-marker]:hidden">
                  <h3 className="h5">{faq.q}</h3>
                  <span
                    aria-hidden="true"
                    className="h5 text-ink transition-transform duration-[400ms] ease-site group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related offers */}
        <section className="border-t border-divider py-[var(--section-y)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="label label-sq text-ink">Often comes next</h2>
            <CtaButton href="/services" label="All services" variant="text" />
          </div>
          <div className="mt-10 border-t border-divider">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="cta group grid items-baseline gap-x-[var(--grid-gutter)] gap-y-2 border-b border-divider py-6 text-ink transition-colors duration-[400ms] ease-site hover:text-primary lg:grid-cols-12 lg:py-8"
              >
                <span className="label label-caps text-text-muted lg:col-span-2">{r.eyebrow}</span>
                <h3 className="h4 lg:col-span-5">{r.title}</h3>
                <p className="p-s text-muted lg:col-span-4">{r.shortDescription}</p>
                <span className="hidden justify-self-end text-base lg:col-span-1 lg:block">
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Price band */}
      <section className="bg-deep px-[var(--grid-margin)] pb-[var(--section-y)] pt-[clamp(6rem,9vw+3.9rem,12rem)] text-white">
        <div className="flex flex-col gap-y-10 lg:flex-row lg:items-end lg:gap-x-[var(--grid-gutter)]">
          <div className="lg:w-2/3">
            <h2 className="label label-sq text-white/70">Price</h2>
            <p className="h2 mt-6">{service.price ?? "Scoped on a free 30-minute call."}</p>
          </div>
          <div className="border-t border-dashed border-[color:var(--clr-border)] pt-8 lg:w-1/3 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-16">
            <p className="max-w-sm text-white/65">
              {service.priceNote ??
                "You get a written read on fit, scope and price before any work starts."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {buttons}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
