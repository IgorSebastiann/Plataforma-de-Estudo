/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['fs-extra'],
  experimental: {
    serverActions: {
      bodySizeLimit: '500mb',
    },
  },
  serverActions: {
    bodySizeLimit: '500mb',
  },
};

export default nextConfig;
