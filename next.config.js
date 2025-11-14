/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config')

const nextConfig = {
  reactStrictMode: true,
  images: {
    /*formats: ["image/avif", "image/webp"],*/
    dangerouslyAllowSVG: true,
    remotePatterns: [{ hostname: "**" }],
    unoptimized: true, // tắt Image Optimization
  },
  typescript: {
    // Production builds vẫn chạy được dù có lỗi type (có thể tùy chỉnh)
    ignoreBuildErrors: process.env.VERCEL_ENV === "production",
  },
  eslint: {
    // Production builds vẫn chạy được dù có lỗi lint
    ignoreDuringBuilds: process.env.VERCEL_ENV === "production",
  },
  i18n,

  // === PHẦN THÊM CHO DOCKER STANDALONE ===
  output: 'standalone',        // tạo .next/standalone để copy vào Docker
  distDir: '.next',            // giữ mặc định, để Docker COPY dễ dàng
};

module.exports = nextConfig;