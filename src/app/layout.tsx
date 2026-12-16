import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_URL, DEFAULT_OG_IMAGE, organizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { OpenAIPixel } from "@/components/OpenAIPixel";
import { AUTH_ENABLED } from "@/lib/auth-config";

/* Type roles: display = Space Grotesk; body = Inter; mono = JetBrains Mono. */
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SIRA | AI Automation Agency & Computer Vision Development",
    template: "%s | SIRA",
  },
  description:
    "AI automation agency building custom AI, computer vision and document processing systems, plus small business websites.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    siteName: "SIRA",
    type: "website",
    locale: "en_US",
    url: "/",
    title: "SIRA | AI & ML Engineering",
    description:
      "Custom machine learning, AI, and computer vision solutions for businesses.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIRA | AI & ML Engineering",
    description:
      "Custom machine learning, AI, and computer vision solutions for businesses.",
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
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-body antialiased bg-background text-text-body">
        <JsonLd data={organizationJsonLd()} />
        <OpenAIPixel />
        {AUTH_ENABLED ? <AuthKitProvider>{shell}</AuthKitProvider> : shell}
        <script async src="https://webchat.instantly.ai/widget/loader.js" data-widget-id="wc_7hj3Ygwo4QNnrs4Mib79ws"></script>
      </body>
      {gaMeasurementId && <GoogleAnalytics gaId={gaMeasurementId} />}
    </html>
  );
}
