/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['viem'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.conway.tech',
      },
    ],
  },
}

module.exports = nextConfig
