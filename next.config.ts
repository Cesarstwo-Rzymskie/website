import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  agentRules: false,
  output: "standalone",
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      new URL("https://cdn.discordapp.com/avatars/*/**")
    ]
  },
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
