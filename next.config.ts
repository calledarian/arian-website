import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/articles/small-business-software-adelaide",
        destination: "/articles/small-business-software-phnom-penh",
        permanent: true,
      },
      // Enable after signing docs/redirects.md:
      // { source: "/blog", destination: "/work", permanent: true },
      // { source: "/blog/:slug", destination: "/work/:slug", permanent: true },
    ];
  },
};

export default nextConfig;