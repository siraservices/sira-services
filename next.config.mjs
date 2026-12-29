/** @type {import('next').NextConfig} */
const nextConfig = {
  // The geist font package ships untranspiled next/font calls.
  transpilePackages: ["geist"],
  // Support and privacy pages for Sira's mobile apps. They are plain HTML in
  // public/apps, made by tools/site.mjs in the expo-portfolio-apps repository.
  async rewrites() {
    return [
      {
        source: "/apps/:app(second-look|day-seven|aisle-be-there|data-plate|stand-here)",
        destination: "/apps/:app/index.html",
      },
    ];
  },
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
