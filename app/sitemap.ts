import type { MetadataRoute } from "next";
import { stars } from "./(site)/data/stars";

const siteUrl = process.env.SITE_URL ?? "https://asma-atlas.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/stars", "/tonight", "/about"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const starPages = stars.map((star) => ({
    url: `${siteUrl}/stars/${star.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...pages, ...starPages];
}
