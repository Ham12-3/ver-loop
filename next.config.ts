import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Worktrees live inside the main checkout, so pin the root to this folder.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
