import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

// A fully static site: `next build` writes plain HTML to out/, which Vercel serves as static files.
// Redirects for the retired marketplace pages live in the root vercel.json.
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  // The practice shell (just-bash, browser build) names node:zlib for its gzip commands. Browsers
  // have no such module, so those commands fail there and everything else works.
  webpack: (config, { webpack }) => {
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^node:zlib$/, (resource: { request: string }) => {
        resource.request = fileURLToPath(new URL("./src/lib/no-zlib.ts", import.meta.url));
      }),
    );
    return config;
  },
};

export default nextConfig;
