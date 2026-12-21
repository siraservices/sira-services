# Cookie consent banner: design

Date: 2026-12-20. Size: small change. Status: approved by Julio ("Go"), with the
corrections under "What changed after approval".

## Why

Julio wants the site to stop breaking privacy rules. Today every visitor gets
tracking scripts the moment a page loads, with no way to say no. The rule that
demands a choice first is the European and UK one; a US site this size generally
only needs the disclosure in its privacy policy. This is general guidance, not
legal advice.

## What is on the site today (origin/main, 2e220f4)

| Script | What it does | Needs a yes first |
| --- | --- | --- |
| Google Analytics (`GoogleAnalytics` in `src/app/layout.tsx`) | Page and form-event measurement; sets `_ga*` cookies | Yes |
| ChatGPT Ads pixel (`src/components/OpenAIPixel.tsx`) | Ad conversion measurement; stores the ad click id in `__oppref`, `__oppcref`, `__obref` cookies | Yes |
| Instantly chat widget (`webchat.instantly.ai` loader in the layout) | Chat; on page load it starts a visitor session and keeps a visitor token in `localStorage` | Open question, see below |
| WorkOS sign-in cookie | Sign-in only | No (necessary) |

Mailchimp is called from the server only and sets nothing in the browser.

## Goals

- No analytics or advertising script loads until the visitor accepts it.
- Reject is as easy as Accept, and a visitor can change their mind later.
- The banner and the Privacy page say exactly what the site does, no more.

## Non-goals

- Showing the banner only in some countries (Julio chose "everyone").
- Google Consent Mode. Scripts are simply not loaded without a yes.
- Changing the chat widget (see open question).

## Anti-goals

- A banner that looks compliant while trackers still run behind it.
- A banner that hides the page or sits on top of the chat button on phones.

## Approaches considered

1. **Everyone sees the banner; nothing optional loads until Accept.** Picked by
   Julio. One behaviour everywhere, nothing to get wrong. Costs measurement for
   visitors who reject or ignore it.
2. **Only Europe and UK visitors see it.** Keeps full US numbers, but depends on
   guessing location and is more to build and test. Everything in approach 1 is
   reused if Julio switches to this later.
3. **No banner; swap Google Analytics for cookie-free analytics.** Ruled out:
   the site also runs an ads pixel, which needs a choice either way.

## Design

**Banner.** A small card fixed near the bottom of the page, in the site's v3
style (paper background, ink text, 4px radius). Bottom-left on desktop; on
phones it floats above the chat button's row. It does not block the page.

```
We use optional cookies to measure site use with Google Analytics
and to measure our ads on ChatGPT. The site works the same
without them.  Privacy Policy

Choose cookies
[ Reject all ]   [ Accept all ]
```

- "Reject all" and "Accept all" use the same button style.
- "Choose cookies" opens two checkboxes, Analytics and Advertising, and a
  "Save choices" button.

**Rules.**

- Until a visitor accepts a category, its script is not on the page at all.
  Rejecting and ignoring the banner both mean off.
- The choice is stored in `localStorage` on that browser and kept for 6 months,
  then the banner asks again.
- A "Cookie settings" control in the footer, next to Privacy and Terms, reopens
  the banner with the current choices filled in.
- If the browser sends the Global Privacy Control signal and the visitor has not
  chosen, that counts as "Reject all" and the banner does not show. An explicit
  choice made through "Cookie settings" wins over the signal.
- Turning a category off after it was on deletes that category's cookies and
  reloads the page, so the already-loaded script stops.

**Privacy page.** A new "Cookies" section (anchor `#cookies`): what Google
Analytics and the ChatGPT Ads pixel set, that both are off until accepted, how to
change the choice, and what is stored without asking (sign-in cookie, the cookie
choice itself, the chat assistant's conversation memory). "Last updated" moves
to December 20, 2026.

## What changed after approval

The design Julio approved said Google Analytics was the only thing needing
permission. That came from a local copy 27 commits behind the live site. On the
live code there is also the ChatGPT Ads pixel, so:

- The pixel is held back until Accept, like Analytics.
- The banner names both and gains "Choose cookies", because there are now two
  separate things to choose between.

Cost Julio has not yet weighed: ChatGPT ad conversions will only be counted for
visitors who accept.

## Open question for Julio

The Instantly chat widget stores a visitor token on page load. A strict reading
of the European rule wants a yes for that too. Holding it back would hide the
chat from everyone who rejects or ignores the banner, and the widget has no
"open" control that would allow a click-to-load button. This change leaves the
chat as it is and discloses it on the Privacy page. Adding it as a third
category later is a small follow-up.

## Left to the builder

- File and component names, and how the banner, the footer control and the
  script loader share the stored choice.
- Exact Tailwind classes, within the v3 tokens.
- Test layout. The storage rules (expiry, privacy signal, turning off) and the
  banner's buttons get unit tests.
