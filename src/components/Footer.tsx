import Link from "next/link";
import { BOOKING_URL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/seo";
import { services } from "@/lib/services";
import { CtaButton } from "@/components/ui/cta-button";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

const companyLinks = [
  { href: "/case-studies", label: "Case studies" },
  { href: "/services#founder", label: "About the founder" },
  { href: "/blog", label: "Blog" },
  { href: "/clips", label: "Free clip toolkit" },
  { href: "/contact", label: "Contact" },
  { href: "/sitemap", label: "Sitemap" },
];

const socialLinks = [
  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { href: SOCIAL_LINKS.github, label: "GitHub" },
];

const footerLink = "text-ink transition-colors duration-200 ease-site hover:text-text-muted";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="label text-text-muted">{title}</h2>
      <ul className="p-s mt-4 space-y-2">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-divider bg-paper px-[var(--grid-margin)] pb-8 pt-[clamp(3rem,3vw+2.3rem,5rem)] text-ink">
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-[var(--grid-gutter)]">
        {/* Brand block */}
        <div className="lg:w-1/4 lg:shrink-0">
          <Link
            href="/"
            className="font-display text-6xl font-semibold leading-none tracking-[-0.04em] text-ink"
          >
            SIRA
          </Link>
          <p className="mt-6 max-w-xs text-text-muted">
            Engineered for production, not just for the demo.
          </p>
          <p className="label label-sq mt-6 text-ink">Booking new projects</p>
          <div className="mt-6">
            <CtaButton href={BOOKING_URL} external label="Book a free call" />
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-x-[var(--grid-gutter)] gap-y-10 md:grid-cols-4">
          <Column title="Services">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={footerLink}>
                  {s.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Company">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contact">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={footerLink}>
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href="tel:+14722368130" className={footerLink}>
                (472) 236-8130
              </a>
            </li>
            <li className="text-text-muted">Charlotte, NC · remote worldwide</li>
            <li className="text-text-muted">English / Español</li>
          </Column>

          <Column title="Social">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLink}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </Column>
        </div>
      </div>

      {/* SMS / text-back disclosure (Twilio A2P 10DLC). Keep this wording exact. */}
      <div className="mt-16 border-t border-dashed border-divider pt-8 text-sm text-text-muted">
        <p className="font-display font-semibold text-ink">
          Call SIRA:{" "}
          <a href="tel:+14722368130" className="underline-offset-4 transition-colors hover:underline">
            (472) 236-8130
          </a>
        </p>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-text-muted">
          If we miss your call, we&apos;ll text you back from this number. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. See our{" "}
          <Link href="/terms" className="underline underline-offset-2 transition-colors hover:text-ink">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-ink">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <div className="label mt-8 flex flex-col justify-between gap-4 text-text-muted sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Aira Development LLC (SIRA). All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link href="/privacy" className="-my-3 py-3 transition-colors hover:text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="-my-3 py-3 transition-colors hover:text-ink">
            Terms
          </Link>
          <CookieSettingsButton className="-my-3 py-3 transition-colors hover:text-ink" />
        </div>
      </div>
    </footer>
  );
}
