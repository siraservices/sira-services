/**
 * Motion tokens. One ease, three durations, used by CSS (--ease, `ease-site`,
 * `duration-200 / [400ms] / [800ms]`), GSAP and Framer Motion alike.
 */

/** cubic-bezier(.15, 1, .3, 1) as a Framer Motion ease. */
export const EASE = [0.15, 1, 0.3, 1] as const;

/** Seconds. fast: hovers and fades; base: panels and progress; slow: reveals and media. */
export const DUR = { fast: 0.2, base: 0.4, slow: 0.8 } as const;

/** Stagger between siblings in a reveal, in seconds. */
export const STAGGER = 0.08;

const [X1, Y1, X2, Y2] = EASE;
const bez = (a: number, b: number, t: number) =>
  3 * a * (1 - t) * (1 - t) * t + 3 * b * (1 - t) * t * t + t * t * t;

/** The same curve as a plain function (progress 0..1), for GSAP and requestAnimationFrame loops. */
export function siteEase(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (bez(X1, X2, mid) < x) lo = mid;
    else hi = mid;
  }
  return bez(Y1, Y2, (lo + hi) / 2);
}
