import type { NextConfig } from 'next'

// Rondina's pages are per-customer and live, so pages opt into dynamic rendering
// with `dynamic = 'force-dynamic'`.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
