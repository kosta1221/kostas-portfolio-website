/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/articles", destination: "/#writing", permanent: true },
      { source: "/github", destination: "https://github.com/kosta1221", permanent: false },
    ];
  },
};

module.exports = nextConfig;
