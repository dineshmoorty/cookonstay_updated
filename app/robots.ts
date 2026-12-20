import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/order"],
    },
    sitemap: "https://www.cookonstay.com/sitemap.xml",
  };
}
