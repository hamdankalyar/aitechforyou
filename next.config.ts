import type { NextConfig } from "next";
import { gitCourseRedirects } from "./topics/git/content/git-course-redirects";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.2.2", "192.168.18.22"],
  poweredByHeader: false,
  redirects: async () => gitCourseRedirects,
};

export default nextConfig;
