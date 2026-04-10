import "dotenv/config";
import { eq, inArray } from "drizzle-orm";
import { createDb } from "./index";
import { cities, countries, guideItems } from "./schema";

async function seed() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is required");
    process.exit(1);
  }
  const db = createDb(url);

  await db
    .insert(countries)
    .values({ code: "ES", name: "España", slug: "es" })
    .onConflictDoNothing({ target: countries.code });

  const [countryRow] = await db
    .select({ id: countries.id })
    .from(countries)
    .where(eq(countries.code, "ES"))
    .limit(1);
  if (!countryRow) throw new Error("No se pudo resolver país ES");
  const countryId = countryRow.id;

  await db
    .insert(cities)
    .values([
      {
        countryId,
        slug: "madrid",
        name: "Madrid",
        summary: "Capital y corazón cultural.",
        centerLat: 40.4168,
        centerLng: -3.7038,
        publishedAt: new Date(),
      },
      {
        countryId,
        slug: "barcelona",
        name: "Barcelona",
        summary: "Mediterráneo y modernismo.",
        centerLat: 41.3874,
        centerLng: 2.1686,
        publishedAt: new Date(),
      },
    ])
    .onConflictDoNothing({ target: [cities.countryId, cities.slug] });

  const cityRows = await db
    .select({ id: cities.id, slug: cities.slug })
    .from(cities)
    .where(eq(cities.countryId, countryId));

  const madridId = cityRows.find((c) => c.slug === "madrid")?.id;
  const bcnId = cityRows.find((c) => c.slug === "barcelona")?.id;
  const cityIds = [madridId, bcnId].filter(Boolean) as string[];

  if (cityIds.length) {
    await db.delete(guideItems).where(inArray(guideItems.cityId, cityIds));
  }

  if (madridId) {
    await db.insert(guideItems).values([
      {
        cityId: madridId,
        type: "business",
        title: "Café Central",
        description: "Cafetería en el centro.",
        lat: 40.4189,
        lng: -3.6919,
        addressLabel: "Calle Mayor 1",
        searchDocument: "café cafétería desayuno",
        published: true,
      },
      {
        cityId: madridId,
        type: "event",
        title: "Mercado de tapas",
        description: "Fin de semana en La Latina.",
        lat: 40.4113,
        lng: -3.7086,
        addressLabel: "La Latina",
        searchDocument: "tapas mercado fin de semana",
        published: true,
      },
    ]);
  }

  if (bcnId) {
    await db.insert(guideItems).values([
      {
        cityId: bcnId,
        type: "business",
        title: "Xiringuito Mar",
        description: "Arroz y vistas al mar.",
        lat: 41.3851,
        lng: 2.1734,
        addressLabel: "Barceloneta",
        searchDocument: "playa arroz mar",
        published: true,
      },
    ]);
  }

  console.log("Seed completado (ES, Madrid, Barcelona + ítems).");
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
