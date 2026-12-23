"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { BOOKING_URL } from "@/lib/seo";
import { families, getServicesByFamily } from "@/lib/services";
import { CtaButton } from "@/components/ui/cta-button";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

/** Offer families with their launched offers, for the Services menu. */
const serviceMenu = families
  .map((family) => ({ family, offers: getServicesByFamily(family.slug) }))
  .filter((group) => group.offers.length > 0);

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

/**
 * Signed-in user chip + sign-out. Only rendered when AuthKit is configured,
 * because useAuth() requires the AuthKitProvider.
 */
function NavUserMenu({
  variant,
  onDone,
}: {
  variant: "desktop" | "mobile";
  onDone?: () => void;
}) {
  const { user, loading, signOut } = useAuth();
  if (loading || !user) return null;

  if (variant === "desktop") {
    return (
      <div className="border-l border-dashed border-divider pl-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-text-muted flex items-center gap-2">
            <User className="h-3.5 w-3.5" />
            {user.firstName || user.email}
          </span>
          <button
            onClick={() => signOut()}
            aria-label="Sign out"
            className="flex items-center gap-2 text-sm font-medium text-text-muted hover:text-text transition-colors duration-200 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 border-t border-divider pt-4">
      <span className="flex items-center gap-2 py-2 text-sm text-text-muted">
        <User className="h-3.5 w-3.5" />
        {user.firstName || user.email}
      </span>
      <button
        onClick={() => {
          signOut();
          onDone?.();
        }}
        className="flex w-full cursor-pointer items-center gap-2 py-2.5 text-left text-sm font-medium text-text-muted hover:text-text"
      >
        <LogOut className="h-3.5 w-3.5" />
        Sign Out
      </button>
    </div>
  );
}

export function Navigation({ authEnabled = true }: { authEnabled?: boolean }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Close the Services menu after navigating.
  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  // Keep the page behind the phone menu from scrolling.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  // Slide the bar away while scrolling down, bring it back on any scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pinned = mobileMenuOpen || servicesOpen;
  const navLink =
    "label block py-2 text-ink transition-colors duration-200 ease-site hover:text-text-muted";

  return (
    <>
      {/* Dims the page while the Services menu is open. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-40 bg-ink/20 transition-opacity duration-[400ms] ease-site ${
          servicesOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-paper text-ink transition-transform duration-[400ms] ease-site ${
          hidden && !pinned ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <nav className="px-[var(--grid-margin)]">
          <div className="grid h-[72px] grid-cols-[auto_1fr_auto] items-center gap-[var(--grid-gutter)]">
            <Link href="/" className="flex cursor-pointer items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded bg-ink">
                <Image
                  src="/sira-mark-white.svg"
                  alt="SIRA mark"
                  width={24}
                  height={24}
                  className="h-6 w-6 -translate-y-px"
                />
              </span>
              <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink">
                SIRA
              </span>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden items-center justify-center gap-6 md:flex">
              {navLinks.map((link) => {
                const active = isActive(pathname, link.href);
                return link.href === "/services" ? (
                  <li
                    key={link.href}
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    onFocus={() => setServicesOpen(true)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setServicesOpen(false);
                      }
                    }}
                    onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      aria-current={active ? "page" : undefined}
                      className={`${navLink} relative after:absolute after:-inset-x-4 after:top-full after:h-6 after:content-[''] ${active ? "underline underline-offset-4" : ""}`}
                    >
                      {link.label}
                    </Link>
                    {servicesOpen && (
                      <div className="absolute inset-x-0 top-full border-t border-divider bg-paper px-[var(--grid-margin)] py-8">
                        <div>
                          <div className="grid grid-cols-3 gap-y-8 lg:grid-cols-6">
                            {serviceMenu.map(({ family, offers }, i) => (
                              <div
                                key={family.slug}
                                className={
                                  i !== 0 ? "border-l border-dashed border-divider px-5" : "pr-5"
                                }
                              >
                                <Link
                                  href={`/services#${family.slug}`}
                                  className="label text-text-muted transition-colors hover:text-ink"
                                >
                                  {family.number} · {family.title}
                                </Link>
                                <ul className="mt-3 space-y-2">
                                  {offers.map((offer) => (
                                    <li key={offer.slug}>
                                      <Link
                                        href={`/services/${offer.slug}`}
                                        className="block text-sm text-ink transition-colors duration-200 hover:text-primary"
                                      >
                                        {offer.title}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                            <div className="flex items-end border-l border-dashed border-divider px-5">
                              <CtaButton href="/services" label="All services" variant="text" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`${navLink} ${active ? "underline underline-offset-4" : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="col-start-3 flex items-center justify-end gap-4">
              <CtaButton
                href={BOOKING_URL}
                external
                label="Book a call"
                variant="outline"
                className="hidden !px-4 !py-3 md:inline-flex"
              />
              {authEnabled && (
                <div className="hidden md:block">
                  <NavUserMenu variant="desktop" />
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                className="-mr-2.5 p-2.5 text-ink md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-t border-divider pb-6 md:hidden">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href} className="border-b border-divider">
                    <Link
                      href={link.href}
                      aria-current={isActive(pathname, link.href) ? "page" : undefined}
                      className="h4 block py-4 text-ink"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-5">
                {serviceMenu.map(({ family, offers }) => (
                  <div key={family.slug}>
                    <p className="label text-text-muted">{family.title}</p>
                    <ul className="mt-2">
                      {offers.map((offer) => (
                        <li key={offer.slug}>
                          <Link
                            href={`/services/${offer.slug}`}
                            className="block py-1.5 text-sm text-ink"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {offer.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div onClick={() => setMobileMenuOpen(false)}>
                <CtaButton
                  href={BOOKING_URL}
                  external
                  label="Book a free call"
                  className="mt-6 w-full"
                />
              </div>

              {authEnabled && (
                <NavUserMenu variant="mobile" onDone={() => setMobileMenuOpen(false)} />
              )}
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
