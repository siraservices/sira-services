import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section heading in the house style: a mono label with a square marker, one
 * tight display heading and an optional muted lede. `flourish` is kept for
 * existing callers; it now continues the title in the same face.
 * `tone="dark"` for sections on `bg-deep`.
 */
export function SectionHeading({
  eyebrow,
  title,
  flourish,
  description,
  align = "left",
  tone = "light",
  size = "md",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  flourish?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          data-reveal
          className={cn(
            "label label-sq mb-5",
            dark ? "text-white/70" : "text-ink",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        data-reveal
        className={cn(size === "lg" ? "h1" : "h2", dark ? "text-white" : "text-ink")}
      >
        {title}
        {flourish && <> {flourish}</>}
      </Tag>
      {description && (
        <p
          data-reveal
          className={cn(
            "p-l mt-6",
            dark ? "text-white/65" : "text-muted",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * Button classes, kept in one place. Colors read the theme variables, so the
 * same class works on light sections and on `bg-deep` / `[data-theme="dark"]`.
 * For the full treatment (rolling label and arrow) use `CtaButton`.
 */
const btnBase =
  "label inline-flex items-center justify-between gap-6 whitespace-nowrap rounded border p-4 transition-colors duration-[400ms] ease-site focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--clr-header)] disabled:pointer-events-none disabled:opacity-50";
const btnOutline = `${btnBase} border-[color:var(--clr-header)] bg-[color:var(--clr-bg)] text-[color:var(--clr-header)] hover:bg-[color:var(--clr-header)] hover:text-[color:var(--clr-bg)]`;

export const btn = {
  primary: `${btnBase} border-[color:var(--clr-header)] bg-[color:var(--clr-header)] text-[color:var(--clr-bg)] hover:border-[color:var(--clr-highlight-fill)] hover:bg-[color:var(--clr-highlight-fill)] hover:text-[color:var(--clr-on-highlight)]`,
  secondary: btnOutline,
  /** Same as `secondary`; the theme variables handle dark sections. */
  secondaryDark: btnOutline,
  link: "label inline-flex items-center gap-2 border-b border-current pb-1 text-[color:var(--clr-header)] transition-colors duration-[400ms] ease-site hover:text-[color:var(--clr-highlight)]",
};
