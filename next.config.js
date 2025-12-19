/** @type {import('next').NextConfig} */
const nextConfig = {
  // allow turbopack but provide a minimal config so Next won't complain
  turbopack: {
    // empty object silences the "webpack/turbopack" error
  },

  // If Next infers the wrong workspace root, set turbopack.root to current project
  // Make sure path is correct for your repo root; "." usually works.
  turbopack: {
    root: "C:\\Users\\manit\\Desktop\\natural-agri",
  },

  // Images unoptimized in dev/build (you already had this)
  images: {
    unoptimized: true,
  },

  // Any experimental keys that are valid for your Next version
  experimental: {
    optimizePackageImports: [], // only keep if used by you
  },
};

export default nextConfig;
