import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Allow Cloudflare quick tunnels so friends can exercise Unlock/Pricing in dev. */
  allowedDevOrigins: ["*.trycloudflare.com"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
