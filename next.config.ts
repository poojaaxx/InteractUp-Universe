import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  // Auth callback URLs can contain one-use secrets. Do not log their queries.
  logging: { incomingRequests: { ignore: [/^\/auth(?:\/|\?|$)/] } },
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
    ] }, { source: "/auth/:path*", headers: [{ key: "Referrer-Policy", value: "no-referrer" }] }];
  },
  turbopack: { root: process.cwd() },
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
