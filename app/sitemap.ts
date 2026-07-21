import type { MetadataRoute } from "next";
import { getAllListings } from "@/lib/listings";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = ["", "/mua", "/cho-thue", "/lien-he"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const listingRoutes: MetadataRoute.Sitemap = getAllListings().map((l) => ({
    url: `${SITE_URL}/can-ho/${l.slug}`,
    lastModified: l.ngayDang,
  }));

  return [...staticRoutes, ...listingRoutes];
}
