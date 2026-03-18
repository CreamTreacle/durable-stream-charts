import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const nextConfig = (phase) => ({
  reactStrictMode: true,
  // Keep dev and build artifacts separate so local `next dev`
  // doesn't get corrupted when `next build` runs in parallel.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"
});

export default nextConfig;
