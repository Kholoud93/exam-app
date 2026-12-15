import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Partial prefetching adds a runtime prerender pass that reads cookies but
  // rejects Date.now(), which axios calls internally. Keep it off while the
  // API layer uses axios.
  partialPrefetching: false,
  experimental: {
    // Client router cache: reuse a visited dynamic page for 30s instead of
    // refetching it on every navigation (the default is 0). Safe because our
    // Server Actions call updateTag/revalidatePath or set cookies, and each of
    // those clears this cache, so a user never sees their own stale change.
    staleTimes: {
      dynamic: 30,
    },
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "exam-app.elevate-bootcamp.cloud",
        pathname: "/storage/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
