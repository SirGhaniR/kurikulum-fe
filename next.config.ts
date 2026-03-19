import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pischool.curriculum.app.ngubartech.com',
        pathname: '/storage/uploads/**',
      },
    ],
  },
};

export default nextConfig;
