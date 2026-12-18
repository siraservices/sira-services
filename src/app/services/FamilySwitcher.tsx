"use client";

import { useEffect, useRef, useState } from "react";

export interface FamilyTab {
  slug: string;
  number: string;
  title: string;
}

/**
 * Sticky family switcher for /services. Each tab is a plain in-page anchor, so
 * it works without JavaScript; the script only highlights the family in view.
 */
export function FamilySwitcher({ tabs, summary }: { tabs: FamilyTab[]; summary: string }) {
  const [active, setActive] = useState(tabs[0]?.slug);
  const [headerHidden, setHeaderHidden] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = tabs
      .map((t) => document.getElementById(t.slug))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    // A family is "current" while it crosses a band just below the sticky bars.
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [tabs]);

  // On narrow screens the tabs scroll sideways; keep the current one in view.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  // The site header slides away on scroll down (same rule as Navigation), so
  // the bar moves up to the top edge then and back under the header after.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHeaderHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Offer families"
      className={`sticky z-40 border-y border-divider bg-paper transition-[top] duration-[400ms] ease-site ${
        headerHidden ? "top-0" : "top-[72px]"
      }`}
    >
      <div className="flex items-center gap-[var(--grid-gutter)] px-[var(--grid-margin)]">
        <ul
          ref={listRef}
          className="relative flex flex-1 gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab) => {
            const current = tab.slug === active;
            return (
              <li key={tab.slug} className="shrink-0">
                <a
                  href={`#${tab.slug}`}
                  aria-current={current ? "true" : undefined}
                  className={`label flex items-center gap-2 border-b py-4 transition-colors duration-[400ms] ease-site ${
                    current
                      ? "border-ink text-ink"
                      : "border-transparent text-text-muted hover:text-primary"
                  }`}
                >
                  <span aria-hidden="true">{tab.number}</span>
                  {tab.title}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="label hidden shrink-0 text-text-muted lg:block">{summary}</p>
      </div>
    </nav>
  );
}
