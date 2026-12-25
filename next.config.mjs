import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

/** @type {import("next").NextConfig} */
const nextConfig = {
  devIndicators: false,
  outputFileTracingRoot: root,
  turbopack: { root },
  // Detect saves even when the filesystem does not forward change events.
  watchOptions: { pollIntervalMs: 1000 },
};

export default nextConfig;
