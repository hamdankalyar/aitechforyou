import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.2.2", "192.168.18.22"],
  poweredByHeader: false,
};

export default nextConfig;
