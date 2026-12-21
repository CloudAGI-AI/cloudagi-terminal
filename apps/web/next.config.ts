import type { NextConfig } from "next";

// The old token-marketplace pages are gone; send their old addresses home.
const retired = ["/marketplace", "/sell", "/dashboard", "/session/:id*", "/status.html"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return retired.map((source) => ({ source, destination: "/", permanent: false }));
  },
};

export default nextConfig;
