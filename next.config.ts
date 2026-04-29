import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files, so we generate an `out/` folder.
  // Note: Next.js `api/*` routes will not be available after export.
  output: "export",
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
