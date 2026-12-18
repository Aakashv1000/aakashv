import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site — exported to /out, then copied to /docs for GitHub Pages.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
