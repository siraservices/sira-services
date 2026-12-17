/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Old case-study slugs (still linked from cached pages) -> live slugs.
    return [
      // About page removed Dec 2026; send old links to the home page.
      { source: "/about", destination: "/", permanent: false },
      {
        source: "/case-studies/rowhome-magazine",
        destination: "/case-studies/rowhome-magazine-website-rebuild",
        permanent: true,
      },
      {
        source: "/case-studies/horseman-wellness-club",
        destination: "/case-studies/horseman-wellness-club-shopify",
        permanent: true,
      },
    ];
  },
  experimental: {
    // Ship the lead-magnet zip with the serverless function that serves it.
    outputFileTracingIncludes: {
      "/api/clips/download": ["./downloads/**"],
    },
  },
};

export default nextConfig;
