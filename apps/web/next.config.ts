import type { NextConfig } from "next";

// A fully static site: `next build` writes plain HTML to out/, which Vercel serves as static files.
// Redirects for the retired marketplace pages live in the root vercel.json.
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
