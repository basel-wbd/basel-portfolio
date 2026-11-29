/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // optional: for static deployment
  images: { unoptimized: true },
  // Lets a second build or dev server run without touching the main .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
