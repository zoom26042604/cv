import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/cv.pdf', destination: '/Nathan_FERRE_CV_Stage.pdf', permanent: false }];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
