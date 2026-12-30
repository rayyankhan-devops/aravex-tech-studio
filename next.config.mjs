/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|woff2|woff|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },
  // Payment receipts were once saved under /public/uploads. Never serve that folder.
  async rewrites() {
    return { beforeFiles: [{ source: '/uploads/:path*', destination: '/_blocked' }] };
  },
  async redirects() {
    return [
      {
        source: '/academy',
        destination: '/training',
        permanent: true,
      },
      {
        source: '/academy/:slug*',
        destination: '/training/:slug*',
        permanent: true,
      },
      {
        source: '/courses',
        destination: '/training',
        permanent: true,
      },
      {
        source: '/courses/:slug*',
        destination: '/training/:slug*',
        permanent: true,
      },
      {
        source: '/insights',
        destination: '/',
        permanent: true,
      },
      {
        source: '/insights/:slug*',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
