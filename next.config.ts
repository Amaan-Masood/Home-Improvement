import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  devIndicators: false,
  async headers() {
    const headers = [{ key: "Cache-Control", value: "public, max-age=86400" }];
    return [
      { source: "/media/:path*", headers },
      { source: "/fonts/:path*", headers },
    ];
  },
};
export default nextConfig;
