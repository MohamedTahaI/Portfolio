import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static HTML in /out: fastest possible hosting, works anywhere.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
