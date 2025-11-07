/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable Turbopack (experimental in Next.js 13+)
  experimental: {
    appDir: true,
    serverActions: true,
    // Enable Turbopack
    turbotrace: {
      contextDirectory: __dirname,
      processCwd: process.cwd(),
    },
  },
  
  // Development server configuration
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
  
  // Linting and type checking
  eslint: {
    ignoreDuringBuilds: true, // 忽略 eslint 检查
  },
  typescript: {
    ignoreBuildErrors: true, // 忽略 TypeScript 检查
  },
  
  // Image optimization
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Enable static HTML export if needed
  // output: 'export',
  
  // Enable React DevTools in production
  reactDevOverlay: true,
  
  // Enable source maps in production
  productionBrowserSourceMaps: false,
  
  // Configure webpack
  webpack: (config, { isServer }) => {
    // Add custom webpack configurations here if needed
    return config;
  },
  
  // Environment variables
  env: {
    // Add environment variables here
    SITE_URL: process.env.SITE_URL || 'http://localhost:3000',
  },
  
  // Enable CORS
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
  
  // Enable experimental features
  experimental: {
    // Enable server actions (if using Next.js 13.4+)
    serverActions: true,
    // Enable new Next.js features
    appDir: true,
  },
  
  // Configure page extensions
  pageExtensions: ['tsx', 'ts', 'jsx', 'js', 'mdx'],
  
  // Configure redirects
  async redirects() {
    return [
      // Example redirect
      // {
      //   source: '/old-faq',
      //   destination: '/faq',
      //   permanent: true,
      // },
    ];
  },
  
  // Configure rewrites
  async rewrites() {
    return [
      // Example rewrite
      // {
      //   source: '/api/:path*',
      //   destination: 'https://api.example.com/:path*',
      // },
    ];
  },
};

module.exports = nextConfig;
