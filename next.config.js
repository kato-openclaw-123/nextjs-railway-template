/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Optimize for Railway deployment
    outputFileTracingIncludes: {
      '/api/**/*': ['./prisma/**/*'],
    },
  },
  // Handle Railway's proxy setup
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ]
  },
}

module.exports = nextConfig