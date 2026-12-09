import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: ["/admin", "/en/admin", "/th/admin", "/my/admin", "/ksw/admin", "/api/"] }],
    sitemap: "https://koamerica.org/sitemap.xml",
  };
}
