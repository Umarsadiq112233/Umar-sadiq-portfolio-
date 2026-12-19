/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export", // fully static site -> ./out
  images: { unoptimized: true }, // images are pre-optimized to webp in /public
  turbopack: { root: import.meta.dirname },
};
export default nextConfig;
