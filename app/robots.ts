import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://milunhealthcare.in"

  return {
    rules: [
      { userAgent: "*", allow: "/", crawlDelay: 1 },
      { userAgent: "Googlebot", allow: "/", crawlDelay: 0 },
      { userAgent: "Bingbot", allow: "/" },
      { userAgent: "Slurp", allow: "/", crawlDelay: 1 },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
