import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '/api/proxy/users',
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self' http://localhost:3000" },
        ],
      },
    ];
  },
};

export default nextConfig;
