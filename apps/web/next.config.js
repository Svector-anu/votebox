/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  // 1. Keeps your shared workspace packages compiled correctly
  transpilePackages: [
    '@votebox/shared', 
    '@votebox/base-adapter', 
    '@votebox/stacks-adapter'
  ],

  // 2. Common fix for Web3/Blockchain libraries in Next.js
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Fixes packages that depend on node modules like 'fs' or 'net'
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: require.resolve('crypto-browserify'),
        stream: require.resolve('stream-browserify'),
        buffer: require.resolve('buffer/'),
      };
    }
    return config;
  },

  // 3. Security & Optimization: External Images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Adjust this to your specific CDN for better security
      },
    ],
  },
};

module.exports = nextConfig;
