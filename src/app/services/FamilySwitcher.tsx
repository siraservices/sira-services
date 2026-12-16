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

  return (
    <nav
      aria-label="Offer families"
      className="sticky top-[68px] z-40 border-y border-divider bg-paper/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 sm:px-10 lg:px-16">
        <ul ref={listRef} className="relative -mx-2 flex flex-1 gap-1 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab) => {
            const current = tab.slug === active;
            return (
              <li key={tab.slug} className="shrink-0">
                <a
                  href={`#${tab.slug}`}
                  aria-current={current ? "true" : undefined}
                  className={`flex items-center gap-2 px-3 py-2 font-display text-sm font-semibold transition-colors duration-200 ${
                    current
                      ? "bg-deep text-white"
                      : "text-muted hover:bg-primary/10 hover:text-primary-dark"
                  }`}
                >
                  <span className={`font-mono text-[10px] ${current ? "text-primary-light" : "text-primary-dark"}`}>
                    {tab.number}
                  </span>
                  {tab.title}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="eyebrow hidden shrink-0 text-muted lg:block">{summary}</p>
      </div>
    </nav>
  );
}
