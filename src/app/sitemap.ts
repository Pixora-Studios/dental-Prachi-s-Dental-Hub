import { MetadataRoute } from "next"
import { siteConfig } from "@/config/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/appointment", "/testimonials", "/contact"].map(
    (route) => ({
      url: `${siteConfig.siteUrl}${route}`,
      lastModified: new Date().toISOString().split("T")[0],
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  )

  return routes
}
