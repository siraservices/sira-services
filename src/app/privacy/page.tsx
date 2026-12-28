import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { buildMetadata } from "@/lib/seo";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How SIRA (Aira Development LLC) handles the information you share through sira.services.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy" flourish="Policy" updated="December 23, 2026">
      <section>
        <h2>What we collect</h2>
        <p>
          When you book a call, send a message, or answer the project-fit questions on this
          site, we receive what you type: your name, email address, and the details of your
          project. If you accept analytics cookies, the site also uses Google Analytics to
          understand which pages are visited; that data is aggregated and does not identify you
          to us.
        </p>
      </section>
      <section id="cookies" className="scroll-mt-28">
        <h2>Cookies</h2>
        <p>
          Two things on this site are optional. Both stay switched off until you accept them in
          the cookie banner:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Google Analytics</strong> sets cookies whose names start with{" "}
            <code>_ga</code> so we can see which pages are visited.
          </li>
          <li>
            <strong>The ChatGPT Ads pixel</strong>, from OpenAI, sets the cookies{" "}
            <code>__oppref</code>, <code>__oppcref</code> and <code>__obref</code> so we can tell
            when one of our ads led to an enquiry.
          </li>
        </ul>
        <p>
          If you reject them or ignore the banner, neither one loads. We keep your choice for six
          months and then ask again. You can change it at any time with{" "}
          <CookieSettingsButton className="font-semibold text-primary-dark underline underline-offset-2" />
          , here or in the footer of any page. Turning one off also deletes its cookies. If your
          browser sends a Global Privacy Control signal, we treat that as a rejection.
        </p>
        <p>
          A few things are stored without asking because a feature depends on them: a sign-in
          cookie if you log in, a record of your cookie choice, and an ID kept by the chat
          assistant (run by Instantly) so that your conversation carries on from page to page.
        </p>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>
          To reply to you, to scope and deliver work you ask for, and to keep a record of the
          conversation. We do not sell your information, add you to a newsletter without your
          sign-up, or share it with anyone outside SIRA except the services that run this site
          (hosting, form storage, scheduling, and email).
        </p>
      </section>
      <section>
        <h2>Newsletter</h2>
        <p>
          If you sign up for The Sira Signal, our weekly newsletter, we keep your email address
          and first name in our email service (Mailchimp) and use them only to send the
          newsletter. Every issue has an unsubscribe link, and you can also ask us to remove you
          at any time.
        </p>
      </section>
      <section>
        <h2>Where it lives</h2>
        <p>
          Form submissions are stored in our site database (Convex). Call bookings are handled
          by Calendly. Email is handled by our email provider. Each of those providers has its
          own privacy policy.
        </p>
      </section>
      <section id="sms" className="scroll-mt-28">
        <h2>SMS and text messaging</h2>
        <p>
          When you call SIRA and we miss your call, we may send you one text reply. If you sign
          up on our <a href="/text">text sign-up page</a>, we keep the name, mobile number and
          message you enter, and which texts you agreed to, in HighLevel, the service we text
          from. We use your phone number and the messages you send only to respond to you and to
          send the kinds of texts you agreed to. We do not sell or share your SMS opt-in data or
          personal information with third parties for marketing purposes. Reply STOP
          at any time to opt out, or HELP for help.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You can ask us to show you, correct, or delete what we hold about you at any time by
          emailing us. We will do so within a reasonable time.
        </p>
      </section>
    </LegalPage>
  );
}
