import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSections } from "@/lib/site-urls";

export const metadata: Metadata = {
  // Root layout applies template "%s | SIRA", so this resolves to "Sitemap | SIRA".
  title: "Sitemap",
  description:
    "Browse every public page on sira.services — company info, AI and ML services, blog articles, and case studies — in one human-readable index.",
  alternates: { canonical: "/sitemap" },
  robots: { index: true, follow: true },
};

export const revalidate = 3600;

export default async function SitemapPage() {
  const sections = await getSiteSections();

  return (
    <div className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40">
      <header className="max-w-4xl">
        <p className="label label-sq text-ink">Index</p>
        <h1 className="h1 mt-6 text-ink">Sitemap</h1>
        <p className="p-l mt-6 max-w-2xl text-muted">
          A complete, human-readable index of every public page on sira.services.
        </p>
      </header>

      <div className="mt-14 border-b border-divider">
        {sections.map((section) => (
          <section
            key={section.title}
            className="grid gap-x-[var(--grid-gutter)] gap-y-4 border-t border-divider py-8 lg:grid-cols-12"
          >
            <h2 className="label label-sq text-ink lg:col-span-4">{section.title}</h2>
            <ul className="lg:col-span-8">
              {section.urls.map((entry, i) => (
                <li key={entry.path} className={i > 0 ? "border-t border-dashed border-divider" : ""}>
                  <Link
                    href={entry.path}
                    className="block py-3 text-ink transition-colors duration-[400ms] ease-site hover:text-primary"
                  >
                    {entry.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
