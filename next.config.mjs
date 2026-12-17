/** @type {import('next').NextConfig} */
const nextConfig = {
  // The geist font package ships untranspiled next/font calls.
  transpilePackages: ["geist"],
  async redirects() {
    return [
      // /about was folded into the founder block on /services.
      { source: "/about", destination: "/services#founder", permanent: true },
      // Computer vision is now part of Custom Company Models.
      {
        source: "/services/computer-vision-solutions",
        destination: "/services/machine-learning-development",
        permanent: true,
      },
      // Old case-study slugs (still linked from cached pages) -> live slugs.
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
