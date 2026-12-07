import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Compile the shared TypeScript package used by web and mobile.
  transpilePackages: ["@adcheck/shared"],
  // Tailwind CSS v4 through Turbopack.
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
