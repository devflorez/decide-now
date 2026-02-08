import type { NextConfig } from "next";
import withPWA from "next-pwa";
import { runtimeCaching } from "next-pwa/cache";

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

const withPwa = withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  runtimeCaching,
});

export default withPwa(nextConfig);
