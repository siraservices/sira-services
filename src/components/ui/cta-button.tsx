import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { btn } from "@/components/ui/section-heading";

type Variant = "primary" | "outline" | "text";

type Common = {
  /** Plain text; it is repeated once for the hover roll. */
  label: string;
  variant?: Variant;
  /** Hide the arrow (text-only button). */
  noArrow?: boolean;
  className?: string;
};

type AsLink = Common & { href: string; external?: boolean };
type AsButton = Common & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

const variantClass: Record<Variant, string> = {
  primary: btn.primary,
  outline: btn.secondary,
  text: "cta-text label relative inline-flex items-center gap-2 py-3.5 text-[color:var(--clr-header)]",
};

/** The small arrow used on buttons and linked rows. Pair with `.cta-arrow`. */
export function Arrow({ className = "cta-arrow" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 10 9" fill="none" aria-hidden="true">
      <path stroke="currentColor" d="M0 4.348h9m-3.887 4 3.887-4-3.887-4" />
    </svg>
  );
}

/**
 * The site's call-to-action button: mono uppercase label that rolls up on
 * hover and an arrow that turns from 45 degrees to level. Renders a Next
 * `Link`, an external `<a>` or a `<button>` depending on the props.
 */
export function CtaButton(props: AsLink | AsButton) {
  const { label, variant = "primary", noArrow, className } = props;
  const cls = cn("cta", variantClass[variant], className);
  const inner = (
    <>
      {variant === "text" ? (
        <span>{label}</span>
      ) : (
        <span className="cta-roll">
          <span data-text={label}>{label}</span>
        </span>
      )}
      {!noArrow && <Arrow />}
    </>
  );

  if (props.href !== undefined) {
    return props.external ? (
      <a href={props.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={props.href} className={cls}>
        {inner}
      </Link>
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { label: _l, variant: _v, noArrow: _n, className: _c, href: _h, ...rest } = props;
  return (
    <button type="button" {...rest} className={cls}>
      {inner}
    </button>
  );
}
