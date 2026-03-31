/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // API Backend URL access (during dev)
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8000/api/:path*", // Backend FastAPI route
      },
    ];
  },
};

module.exports = nextConfig;
