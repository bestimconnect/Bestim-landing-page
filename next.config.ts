import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel sets VERCEL_ENV=production only for the real site. Passed on so browser code agrees with the server.
  env: { NEXT_PUBLIC_LIVE_DB: process.env.VERCEL_ENV === "production" ? "1" : "" },
  // Dashboard uploads: three 2 MB pictures in one form, or one 10 MB team file (default limit is 1 MB).
  experimental: { serverActions: { bodySizeLimit: "12mb" } },
  // English is the default language of the website (founder, 2026-12-12).
  redirects: async () => [
    { source: "/", destination: "/en", permanent: false },
    // Shared-vehicle links have no language in them. Next.js keeps the ?token=… part.
    { source: "/receive", destination: "/en/receive", permanent: false },
  ],
};

export default nextConfig;
