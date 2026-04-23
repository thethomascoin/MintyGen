import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "dimg.dreamflow.cloud",
      },
      {
        protocol: "https",
        hostname: "replicate.delivery",
      }
    ],
  },
  serverExternalPackages: ["@skalenetwork/filestorage.js", "web3", "web3-bzz", "swarm-js"],
};

export default nextConfig;
