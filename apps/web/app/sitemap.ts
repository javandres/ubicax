import type { MetadataRoute } from "next";
import { fetchCountries, fetchCitiesByCountry } from "@/lib/directory-api";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const entries: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
  ];

  try {
    const countries = await fetchCountries({ cache: "no-store" });
    for (const c of countries) {
      entries.push({
        url: `${base}/explore/${c.code}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
      const cities = await fetchCitiesByCountry(c.code, { cache: "no-store" });
      for (const city of cities) {
        entries.push({
          url: `${base}/guides/${city.slug}?countryCode=${encodeURIComponent(c.code)}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }
  } catch {
    /* API no disponible en build: mantenemos al menos la home */
  }

  return entries;
}
