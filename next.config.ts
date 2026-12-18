import type { NextConfig } from "next";

/** Browser cache 7 days; after that, serve from cache while refreshing in the background (30 days). */
const assetCache = "public, max-age=604800, stale-while-revalidate=2592000";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimised images stay cached on Vercel's edge for 31 days.
    // When you replace a photo, give the new file a new name so visitors get it straight away.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: assetCache }] },
    ];
  },
};

export default nextConfig;
