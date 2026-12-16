import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the engineering site's assets separate from the legacy storefront's
  // /_next namespace while /shop is served locally on kundu.tech.
  assetPrefix: "/kundu-assets",
  async rewrites() {
    return [
      { source: "/kundu-assets/_next/:path*", destination: "/_next/:path*" },
      { source: "/shop/catalogue", destination: "https://kundu-electronics.vercel.app/shop" },
      { source: "/shop/catalogue/:path*", destination: "https://kundu-electronics.vercel.app/shop/:path*" },
      { source: "/_next/static/:path*", destination: "https://kundu-electronics.vercel.app/_next/static/:path*" },
      { source: "/images/:path*", destination: "https://kundu-electronics.vercel.app/images/:path*" },
      { source: "/products/:path*", destination: "https://kundu-electronics.vercel.app/products/:path*" },
      { source: "/cart", destination: "https://kundu-electronics.vercel.app/cart" },
      { source: "/account/:path*", destination: "https://kundu-electronics.vercel.app/account/:path*" },
      { source: "/account", destination: "https://kundu-electronics.vercel.app/account" },
      { source: "/orders/:path*", destination: "https://kundu-electronics.vercel.app/orders/:path*" },
      { source: "/admin/:path*", destination: "https://kundu-electronics.vercel.app/admin/:path*" },
      { source: "/api/:path*", destination: "https://kundu-electronics.vercel.app/api/:path*" }
    ];
  }
};

export default nextConfig;
