import type { NextConfig } from "next";

// GitHub Pages serves this project from /thitlwin-portfolio as a static site.
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? "/thitlwin-portfolio" : "",
  },
  ...(isPages
    ? {
        output: "export" as const,
        basePath: "/thitlwin-portfolio",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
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
