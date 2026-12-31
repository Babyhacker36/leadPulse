import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Plain files, so any web host can serve it.
  basePath: "/leadpulse", // Lives at louiscarterjr.com/leadpulse
};

export default nextConfig;
