import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "@/lib/seo";

/**
 * Shared shell for the Privacy and Terms pages. The copy is boilerplate for
 * the owner to review before launch; it is not legal advice.
 */
export function LegalPage({
  eyebrow,
  title,
  flourish,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  flourish: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40">
      <header className="max-w-4xl">
        <p className="label label-sq text-ink">{eyebrow}</p>
        <h1 className="h1 mt-6 text-ink">
          {title} {flourish}
        </h1>
      </header>

      <div className="mt-12 grid gap-x-[var(--grid-gutter)] gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <div className="flex items-baseline justify-between gap-6 border-y border-divider py-4">
            <span className="label text-text-muted">Last updated</span>
            <span className="text-right text-ink">{updated}</span>
          </div>
        </div>

        <div className="lg:col-span-8 lg:col-start-5">
          <div className="max-w-[46rem] space-y-8 leading-[1.6] text-text-body [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-[1.25rem] [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_p]:mt-3">
            {children}
          </div>

          <p className="p-s mt-14 max-w-[46rem] border-t border-divider pt-6 text-muted">
            Questions about this page? Email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-ink underline underline-offset-4 transition-colors duration-[400ms] ease-site hover:text-primary"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
