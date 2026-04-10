import { Injectable, NotFoundException } from "@nestjs/common";
import { and, asc, eq, gt, isNotNull, sql } from "drizzle-orm";
import { Inject } from "@nestjs/common";
import { DRIZZLE } from "../db/db.module";
import type { UbicaDb } from "../db/index";
import { cities, countries, guideItems } from "../db/schema";

function pointGeoJson(lat: number, lng: number) {
  return {
    type: "Point" as const,
    coordinates: [lng, lat] as [number, number],
  };
}

@Injectable()
export class DirectoryService {
  constructor(@Inject(DRIZZLE) private readonly db: UbicaDb) {}

  async listCountries(): Promise<Array<{ code: string; name: string }>> {
    const rows = await this.db
      .selectDistinct({
        code: countries.code,
        name: countries.name,
      })
      .from(countries)
      .innerJoin(cities, eq(cities.countryId, countries.id))
      .where(isNotNull(cities.publishedAt))
      .orderBy(asc(countries.name));

    return rows;
  }

  async listCitiesByCountry(
    countryCode: string,
  ): Promise<Array<{ id: string; slug: string; name: string; summary: string | null }>> {
    const code = countryCode.toUpperCase();
    const [country] = await this.db
      .select({ id: countries.id })
      .from(countries)
      .where(eq(countries.code, code))
      .limit(1);

    if (!country) {
      throw new NotFoundException("País desconocido");
    }

    const rows = await this.db
      .select({
        id: cities.id,
        slug: cities.slug,
        name: cities.name,
        summary: cities.summary,
      })
      .from(cities)
      .where(and(eq(cities.countryId, country.id), isNotNull(cities.publishedAt)))
      .orderBy(asc(cities.name));

    if (rows.length === 0) {
      throw new NotFoundException("Sin ciudades publicadas en este país");
    }

    return rows;
  }

  async getCityBySlug(countryCode: string, citySlug: string) {
    const code = countryCode.toUpperCase();
    const [row] = await this.db
      .select({
        id: cities.id,
        slug: cities.slug,
        name: cities.name,
        summary: cities.summary,
        centerLat: cities.centerLat,
        centerLng: cities.centerLng,
        countryCode: countries.code,
        countryName: countries.name,
      })
      .from(cities)
      .innerJoin(countries, eq(cities.countryId, countries.id))
      .where(
        and(
          eq(countries.code, code),
          eq(cities.slug, citySlug),
          isNotNull(cities.publishedAt),
        ),
      )
      .limit(1);

    if (!row) {
      throw new NotFoundException("Ciudad no encontrada o no publicada");
    }

    return {
      id: row.id,
      slug: row.slug,
      name: row.name,
      summary: row.summary,
      countryCode: row.countryCode,
      countryName: row.countryName,
      center: pointGeoJson(row.centerLat, row.centerLng),
      bounds: null as null,
    };
  }

  async listGuideItems(
    cityId: string,
    opts: {
      limit: number;
      cursor?: string;
      type?: string;
      bbox?: string;
    },
  ) {
    const limit = Math.min(Math.max(opts.limit, 1), 100);
    const conditions = [
      eq(guideItems.cityId, cityId),
      eq(guideItems.published, true),
    ] as ReturnType<typeof eq>[];

    if (opts.type) {
      conditions.push(
        eq(
          guideItems.type,
          opts.type as "business" | "event" | "promotion" | "area",
        ),
      );
    }

    if (opts.bbox) {
      const parts = opts.bbox.split(",").map(Number);
      if (parts.length === 4 && parts.every((n) => !Number.isNaN(n))) {
        const [minLng, minLat, maxLng, maxLat] = parts;
        conditions.push(isNotNull(guideItems.lat));
        conditions.push(isNotNull(guideItems.lng));
        conditions.push(sql`${guideItems.lng} >= ${minLng}`);
        conditions.push(sql`${guideItems.lng} <= ${maxLng}`);
        conditions.push(sql`${guideItems.lat} >= ${minLat}`);
        conditions.push(sql`${guideItems.lat} <= ${maxLat}`);
      }
    }

    if (opts.cursor) {
      conditions.push(gt(guideItems.id, opts.cursor));
    }

    const rows = await this.db
      .select({
        id: guideItems.id,
        type: guideItems.type,
        title: guideItems.title,
        description: guideItems.description,
        businessId: guideItems.businessId,
        lat: guideItems.lat,
        lng: guideItems.lng,
        addressLabel: guideItems.addressLabel,
      })
      .from(guideItems)
      .where(and(...conditions))
      .orderBy(asc(guideItems.id))
      .limit(limit + 1);

    const hasMore = rows.length > limit;
    const slice = hasMore ? rows.slice(0, limit) : rows;
    const last = slice[slice.length - 1];
    const nextCursor = hasMore && last ? last.id : null;

    const items = slice.map((r) => ({
      id: r.id,
      type: r.type,
      title: r.title,
      description: r.description ?? null,
      businessId: r.businessId ?? null,
      location:
        r.lat != null && r.lng != null
          ? pointGeoJson(r.lat, r.lng)
          : null,
      addressLabel: r.addressLabel ?? null,
    }));

    return { items, nextCursor };
  }
}
