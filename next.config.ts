import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    '/api/media/[...slug]': ['./private-assets/**/*'],
    '/api/case-data': ['./private-assets/message/**/*'],
    '/case': ['./private-assets/message/**/*'],
  },
};

export default nextConfig;

