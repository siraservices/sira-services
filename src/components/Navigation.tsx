"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, User, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { BOOKING_URL } from "@/lib/seo";
import { families, getServicesByFamily } from "@/lib/services";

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
      <div className="ml-4 pl-4 border-l border-text-muted/20">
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
    <div className="mt-4 pt-4 border-t border-text-muted/20">
      <span className="block px-4 py-2 text-sm text-text-muted flex items-center gap-2">
        <User className="h-3.5 w-3.5" />
        {user.firstName || user.email}
      </span>
      <button
        onClick={() => {
          signOut();
          onDone?.();
        }}
        className="block w-full text-left px-4 py-2.5 text-sm font-medium text-text-muted hover:text-text flex items-center gap-2 cursor-pointer"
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

  // Close the Services menu after navigating.
  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  const linkBase = "text-text-muted hover:text-text hover:bg-surface-hover";
  const linkActive = "text-primary-dark bg-primary/10";

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-divider bg-paper/95 text-ink backdrop-blur-md"
    >
      <nav className="mx-auto max-w-7xl px-6 py-4 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2.5 cursor-pointer">
            <span className="flex h-9 w-9 items-center justify-center bg-deep">
              <Image
                src="/sira-mark-white.svg"
                alt="SIRA mark"
                width={20}
                height={20}
                className="h-5 w-5"
              />
            </span>
            <span className="text-xl font-display font-extrabold tracking-tight text-text">
              SIRA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.href === "/services" ? (
                <div
                  key={link.href}
                  className="relative"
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
                    className={`lift-on-hover relative block px-3.5 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive(pathname, link.href) ? linkActive : linkBase
                    }`}
                  >
                    {link.label}
                  </Link>
                  {servicesOpen && (
                    <div className="absolute left-1/2 top-full w-[44rem] -translate-x-1/2 pt-3">
                      <div className="grid grid-cols-3 gap-x-8 gap-y-6 border border-divider bg-paper p-6 shadow-card">
                        {serviceMenu.map(({ family, offers }) => (
                          <div key={family.slug}>
                            <Link
                              href={`/services#${family.slug}`}
                              className="eyebrow text-primary-dark hover:text-primary"
                            >
                              {family.number} · {family.title}
                            </Link>
                            <ul className="mt-3 space-y-2">
                              {offers.map((offer) => (
                                <li key={offer.slug}>
                                  <Link
                                    href={`/services/${offer.slug}`}
                                    className="block text-sm font-medium text-text-muted transition-colors hover:text-primary-dark"
                                  >
                                    {offer.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="flex items-end">
                          <Link
                            href="/services"
                            className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-primary-dark hover:text-primary"
                          >
                            All services
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`lift-on-hover relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive(pathname, link.href) ? linkActive : linkBase
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex h-9 items-center gap-1.5 bg-primary px-4 font-display text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-dark"
            >
              Book a call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {authEnabled && <NavUserMenu variant="desktop" />}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="p-2 text-text-muted transition-colors duration-200 hover:text-text md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain pb-4 pt-4 border-t border-text-muted/20 animate-fade-in">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive(pathname, link.href)
                      ? "text-primary-dark bg-primary/10"
                      : "text-text-muted hover:text-text hover:bg-surface-hover"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 border-t border-text-muted/20 pt-4">
              {serviceMenu.map(({ family, offers }) => (
                <div key={family.slug} className="px-4 py-2">
                  <p className="eyebrow text-primary-dark">{family.title}</p>
                  <ul className="mt-2 space-y-1">
                    {offers.map((offer) => (
                      <li key={offer.slug}>
                        <Link
                          href={`/services/${offer.slug}`}
                          className="block py-1.5 text-sm font-medium text-text-muted hover:text-text"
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

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 flex h-11 items-center justify-center bg-primary font-display text-sm font-semibold text-white"
            >
              Book a free call
            </a>

            {authEnabled && (
              <NavUserMenu variant="mobile" onDone={() => setMobileMenuOpen(false)} />
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
