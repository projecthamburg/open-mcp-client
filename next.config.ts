import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages';

const nextConfig: NextConfig = {
  // For GitHub Pages deployment
  ...(isGitHubPages && {
    output: 'export',
    basePath: '/open-mcp-client',
    assetPrefix: '/open-mcp-client/',
    images: {
      unoptimized: true,
    },
  }),

  // Environment variables available to the browser
  env: {
    NEXT_PUBLIC_COPILOT_RUNTIME_URL: process.env.NEXT_PUBLIC_COPILOT_RUNTIME_URL || '/api/copilotkit',
  },
};

export default nextConfig;
