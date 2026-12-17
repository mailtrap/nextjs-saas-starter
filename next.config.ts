import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `pnpm dev` listens on 0.0.0.0 and the default NEXT_PUBLIC_APP_URL is 127.0.0.1.
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
