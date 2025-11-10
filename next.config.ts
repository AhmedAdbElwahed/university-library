import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://placehold.co/**"),
      new URL("https://ik.imagekit.io/**"),
      new URL("http://localhost:8080/**"),
    ],
  },
};

export default nextConfig;
