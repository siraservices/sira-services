# The Sira Signal: weekly newsletter and blog

Each week's issue is published twice:

1. **On the blog** at `https://www.sira.services/blog/<slug>`, from an entry in
   `src/content/newsletter/posts.json`.
2. **By email** through Mailchimp, to audience members tagged `newsletter`. The email
   links to the blog post.

## Publishing a blog post

Add one object to the array in `src/content/newsletter/posts.json` in a pull
request. When the PR is merged, Vercel deploys the site and the post goes live
at its `publishedAt` time. A post merged Monday with a Tuesday 8:00 AM ET
`publishedAt` appears Tuesday at 8:00 AM, with no further step.

```json
{
  "title": "AI This Week: Free AI Agents That Click for You",
  "slug": "ai-this-week-free-ai-agents-dec-2026",
  "excerpt": "One or two sentences, under 160 characters, used on the blog list and in search results.",
  "tags": ["ai-news", "ai-agents", "small-business", "the-sira-signal"],
  "publishedAt": "2026-12-22T08:00:00-05:00",
  "content": "<p>…</p><h2>…</h2>…"
}
```

Rules (checked by `src/__tests__/newsletter-posts.test.ts`):

- `slug`: lowercase words joined by hyphens, unique.
- `publishedAt`: ISO 8601 with a time zone offset (`-05:00` in winter, `-04:00` in summer for ET).
- `content`: HTML using only `p`, `h2`, `h3`, `ul`, `ol`, `li`, `a`, `strong`,
  `em`, `blockquote` and `hr`. No scripts, styles, iframes or inline event
  handlers. The blog renders it with the site's `.prose` styles (Geist type,
  ink on paper, underlined links with the terracotta hover), so it matches the
  rest of the site without any per-post styling.
- Every claim links to the page it came from; end with a "Sources" list.

A Convex post with the same slug (made in `/admin/posts`) overrides the file,
so a post can be corrected from the admin page in an emergency.

## Signup form

`NewsletterSignup` sits at the bottom of the blog list and above the call to
action on every post. It posts to `/api/newsletter/subscribe`, which upserts
the member in the Mailchimp audience and adds the `newsletter` tag. Someone
who unsubscribed earlier stays unsubscribed. Only people who
submit the form (or who agreed some other way) belong on the list.

Vercel environment variables (Production):

| Name | Value |
| --- | --- |
| `MAILCHIMP_API_KEY` | A Mailchimp API key (Profile > Extras > API keys); it ends in the data center, such as `-us21` |
| `MAILCHIMP_AUDIENCE_ID` | The audience id (Audience > Settings > Audience name and defaults) |

Without them the form shows an error and nothing is stored.

## Sending the email

The email is a Mailchimp regular campaign to the audience's `newsletter`
tag, sent from an authenticated sira.services domain. Its footer carries the
mailing address and Mailchimp's unsubscribe link, and its main link points to
the blog post with
`?utm_source=newsletter&utm_medium=email&utm_campaign=issue-<n>`.

## Weekly GitHub tools section

Every issue, email and blog post, ends with "Free tools to add to your
Claude": 3 to 5 open-source GitHub repos a local business owner can add to
Claude quickly. Each week's research step:

1. Search GitHub for Claude skills and MCP servers that were active in the
   last 30 days, sorted by stars, including weekly trending lists.
2. Keep only repos that have an open-source license (MIT, Apache 2.0, BSD and
   the like), are maintained, and install in Claude without code: a skill file
   uploaded under Customize > Skills, or a hosted server added as a custom
   connector. Official repos from the business tool's own company come first.
3. Read each repo's README to confirm what it does and how it installs. Never
   recommend a `curl | bash` installer or anything that asks for passwords.
4. Prefer tools that fit local businesses: marketing, reviews and local SEO,
   payments and point of sale, bookings, email and calendar, bookkeeping.
5. For each pick, write one or two plain sentences: what it does for the
   business, how to install it, and its license and star count as of that week.
   Don't repeat a pick from the last four issues unless it shipped something new.
6. End the section with the caution line about installing only from the
   official repo and checking what access a tool asks for.
