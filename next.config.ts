import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the site is plain files (any static host), and bunshin captures the build from disk.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
