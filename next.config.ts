import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Avoid spawning child processes for prerender/static analysis on Windows.
    workerThreads: true,
    // Keep builds deterministic and lighter for local/dev environments.
    cpus: 1,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
