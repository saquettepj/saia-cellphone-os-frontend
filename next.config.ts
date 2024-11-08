import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: {
    buildActivity: false,
  },
  webpack: (config) => {
    config.stats = 'errors-warnings';
    return config;
  },
};

export default nextConfig;