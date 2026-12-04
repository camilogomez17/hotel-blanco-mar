import type { NextConfig } from "next";
import { siteRoutes } from "./app/data/site-routes";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.trvl-media.com",
        pathname: "/lodging/**",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/servicios",
        destination: siteRoutes.information.es,
        permanent: true,
      },
      {
        source: "/en/services",
        destination: siteRoutes.information.en,
        permanent: true,
      },
      {
        source: "/en/servicios",
        destination: siteRoutes.information.en,
        permanent: true,
      },
      ...Object.values(siteRoutes)
        .filter((route) => route !== siteRoutes.home)
        .map((route) => ({
          source: "/en" + route.es,
          destination: route.en,
          permanent: true,
        })),
    ];
  },

  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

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