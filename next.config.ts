import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Keeps Next from picking a lockfile in a parent folder as the project root.
  turbopack: { root: __dirname },
};

export default nextConfig;
