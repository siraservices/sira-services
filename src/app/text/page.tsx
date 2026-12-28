import type { Metadata } from "next";
import { buildMetadata, CONTACT_EMAIL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Get Texts From SIRA",
  description:
    "Sign up for text messages from SIRA (Aira Development LLC): replies to your questions, project updates and, if you choose, offers.",
  path: "/text",
});

const steps = [
  "Open the chat box in the bottom corner of this page.",
  "Enter your name, your mobile number and your question.",
  "Tick the box for each kind of text you want, then send.",
];

const messages = [
  {
    title: "Replies and updates",
    body: "Answers to what you asked us, appointment details and updates on work we are doing for you.",
  },
  {
    title: "Offers",
    body: "Occasional news about our websites, phone answering and automation services. Only if you tick the box for promotional texts.",
  },
];

const link =
  "underline underline-offset-4 transition-colors duration-[400ms] ease-site hover:text-primary";

/**
 * SMS opt-in page for the A2P 10DLC registration of (472) 236-8130 in
 * HighLevel. The HighLevel chat box must stay the only form here that asks for
 * a phone number. Links to this page use a plain <a>, so its script always
 * runs on a full page load.
 */
export default function TextSignUpPage() {
  return (
    <div className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40">
      <header className="max-w-4xl">
        <p className="label label-sq text-ink">Text messages</p>
        <h1 className="h1 mt-6 text-ink">Get texts from SIRA</h1>
        <p className="p-l mt-6 max-w-2xl text-muted">
          Ask us a question and we will answer by text. You choose which texts you get, and you
          can stop them at any time.
        </p>
      </header>

      <div className="mt-14 border-b border-divider">
        <section className="grid gap-x-[var(--grid-gutter)] gap-y-4 border-t border-divider py-8 lg:grid-cols-12">
          <h2 className="label label-sq text-ink lg:col-span-4">How to sign up</h2>
          <ol className="lg:col-span-8">
            {steps.map((step, i) => (
              <li
                key={step}
                className={`flex gap-4 py-3 text-ink ${i > 0 ? "border-t border-dashed border-divider" : ""}`}
              >
                <span className="label pt-1 text-muted">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-x-[var(--grid-gutter)] gap-y-4 border-t border-divider py-8 lg:grid-cols-12">
          <h2 className="label label-sq text-ink lg:col-span-4">What we send</h2>
          <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {messages.map((m) => (
              <div key={m.title}>
                <dt className="font-semibold text-ink">{m.title}</dt>
                <dd className="mt-2 text-muted">{m.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="grid gap-x-[var(--grid-gutter)] gap-y-4 border-t border-divider py-8 lg:grid-cols-12">
          <h2 className="label label-sq text-ink lg:col-span-4">The details</h2>
          <div className="max-w-[46rem] space-y-4 text-ink lg:col-span-8">
            <p>
              Texts come from (472) 236-8130. Message frequency varies. Message and data rates may
              apply. Reply STOP to opt out at any time, or HELP for help.
            </p>
            <p>
              Signing up is optional and is not a condition of buying anything from us. We do not
              sell or share your mobile number or your text sign-up with third parties for
              marketing purposes.
            </p>
            <p>
              Read our{" "}
              <a href="/terms#sms" className={link}>
                SMS Terms
              </a>{" "}
              and{" "}
              <a href="/privacy#sms" className={link}>
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </section>

        <section className="grid gap-x-[var(--grid-gutter)] gap-y-4 border-t border-divider py-8 lg:grid-cols-12">
          <h2 className="label label-sq text-ink lg:col-span-4">Who is texting you</h2>
          <address className="not-italic text-ink lg:col-span-8">
            <p className="font-semibold">SIRA (Aira Development LLC)</p>
            <p className="mt-2">1032 Charles Ave, Charlotte, NC 28205</p>
            <p>
              <a href="tel:+14722368130" className={link}>
                (472) 236-8130
              </a>
            </p>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </address>
        </section>
      </div>

      {/* HighLevel text sign-up box, with its own unticked consent boxes. */}
      <script
        async
        src="https://widgets.leadconnectorhq.com/loader.js"
        data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
        data-widget-id="6b329e64455e0a90c9f456eb"
      />
    </div>
  );
}
