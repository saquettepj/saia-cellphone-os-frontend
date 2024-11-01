import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.stats = 'errors-warnings'
    return config
  },
}

export default nextConfig
