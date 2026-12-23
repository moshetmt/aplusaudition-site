import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  /* Tailles préparées par scripts/tailles-images.py : le téléphone ne charge plus la photo d'ordinateur (23/12). */
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes: [640, 828, 1080, 1500, 2000], imageSizes: [120, 480] },
  trailingSlash: true,
};

export default nextConfig;
