import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/flawless-auto",
  assetPrefix: "/flawless-auto/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
