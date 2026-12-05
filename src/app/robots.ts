import type { MetadataRoute } from "next";
// This independent prototype stays out of search until an owner decision.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
