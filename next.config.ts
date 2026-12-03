import type { NextConfig } from "next";
import { SERIES_BRIDGE } from "./src/api/seriesBridge";
import { categorySlug } from "./src/api/catalogSlug";

const nextConfig: NextConfig = {
  images: {
    // Cap generated widths at 1920px. Without this the srcset offers 2048 and
    // 3840px versions, which crawlers fetch and flag as "Image too big".
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Allowed quality values (Next 16 only serves listed ones): 90 for product photos.
    qualities: [75, 90],
    remotePatterns: [
      { protocol: "https", hostname: "pblol2.blob.core.windows.net" },
      { protocol: "https", hostname: "images.unsplash.com" },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },
    ],
  },
  async redirects() {
    return [
      // One URL per series (SEO fix list, Dec 2026): the configurator lives at
      // /products/<family>/<series>, and the old /series/<id> URLs move there
      // permanently (308; the ?opt.* query string is passed through).
      ...Object.entries(SERIES_BRIDGE).map(([id, { catalog }]) => ({
        source: `/series/${id}`,
        destination: `/products/${categorySlug(catalog)}/${id}`,
        permanent: true,
      })),
      // The memberships overview was replaced by one page per association.
      { source: "/memberships", destination: "/memberships/hea", permanent: true },
      // Filtration pages and water-treatment posts removed Oct 2026: HIFLUX
      // Co., Ltd. doesn't make industrial filtration, so Hiflux UK doesn't sell
      // it. Permanent redirects keep existing links and rankings off a 404.
      ...[
        "/industrial-filtration-systems",
        "/industrial-strainers",
        "/magnetic-filters",
        "/news/backwashing-filter-cycles-municipal-industrial",
        "/news/high-flow-industrial-water-filter-selection-guide",
      ].map((source) => ({ source, destination: "/products", permanent: true })),
      // Application guides moved under /news (December 2026).
      ...["hydrogen-refuelling", "wellhead-pressure-control", "research-and-testing", "chemical-processing", "power-generation"].map((slug) => ({
        source: `/applications/${slug}`,
        destination: `/news/${slug}-guide`,
        permanent: true,
      })),
      // The product API uses catalogId "regulators", but the canonical category
      // slug across the site is "high-pressure-regulators". Permanently redirect
      // the alias so the duplicate /products/regulators/... URLs collapse to one.
      {
        source: "/products/regulators/:path*",
        destination: "/products/high-pressure-regulators/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
