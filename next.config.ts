import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  async rewrites() {
    // No rewrites needed: Better Auth lives at /api/auth/* on this
    // deployment, which is exactly what the client expects in production.
    return [];
  },
};

export default nextConfig;
