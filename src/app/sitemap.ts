import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://holding-btp.vercel.app";
  const locales = ["fr", "en"];
  const pages = ["", "/mentions-legales", "/politique-confidentialite"];

  const routes: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      routes.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : "yearly",
        priority: page === "" ? 1.0 : 0.4,
      });
    }
  }

  return routes;
}
