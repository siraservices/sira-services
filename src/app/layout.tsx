import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";
import { SITE_URL, DEFAULT_OG_IMAGE, organizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ConsentScripts } from "@/components/consent/ConsentScripts";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { AUTH_ENABLED } from "@/lib/auth-config";

/* Type roles: Geist for display and body, Geist Mono for labels (see tailwind.config.ts). */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SIRA | AI Automation Agency & Computer Vision Development",
    template: "%s | SIRA",
  },
  description:
    "AI automation agency building custom AI, computer vision and document processing systems, plus small business websites.",
  alternates: { canonical: "/" },
  // Bump ?v= when the icon changes: browsers cache favicons by URL.
  icons: { icon: "/favicon.svg?v=2" },
  openGraph: {
    siteName: "SIRA",
    type: "website",
    locale: "en_US",
    url: "/",
    title: "SIRA | AI & ML Engineering",
    description:
      "SIRA builds practical AI, computer vision, automation and websites for small businesses, and gets them into production.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIRA | AI & ML Engineering",
    description:
      "SIRA builds practical AI, computer vision, automation and websites for small businesses, and gets them into production.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  const shell = (
    <ConvexClientProvider authEnabled={AUTH_ENABLED}>
      <div className="min-h-screen flex flex-col">
        <Navigation authEnabled={AUTH_ENABLED} />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </ConvexClientProvider>
  );

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-body antialiased bg-background text-text-body">
        <JsonLd data={organizationJsonLd()} />
        {AUTH_ENABLED ? <AuthKitProvider>{shell}</AuthKitProvider> : shell}
        {/* Google Analytics and the ChatGPT Ads pixel load only after the visitor accepts them. */}
        <ConsentScripts gaId={gaMeasurementId} />
        <CookieBanner />
        <script async src="https://webchat.instantly.ai/widget/loader.js" data-widget-id="wc_7hj3Ygwo4QNnrs4Mib79ws"></script>
      </body>
    </html>
  );
}
