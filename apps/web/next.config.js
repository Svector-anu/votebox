
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    transpilePackages: ['@skillbadge/shared', '@skillbadge/base-adapter', '@skillbadge/stacks-adapter'],
};

module.exports = nextConfig;
