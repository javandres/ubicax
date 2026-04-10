import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { and, eq, ilike, isNotNull, or } from "drizzle-orm";
import { randomUUID } from "crypto";
import { DRIZZLE } from "../db/db.module";
import type { UbicaDb } from "../db/index";
import {
  cities,
  countries,
  guideChatMessages,
  guideChatSessions,
  guideItems,
} from "../db/schema";

@Injectable()
export class GuideSearchService {
  constructor(@Inject(DRIZZLE) private readonly db: UbicaDb) {}

  async searchInCity(
    cityId: string,
    query: string,
    limit = 20,
  ): Promise<
    Array<{
      id: string;
      title: string;
      description: string | null;
      type: string;
      lat: number | null;
      lng: number | null;
      addressLabel: string | null;
    }>
  > {
    const q = query.trim();
    if (!q) return [];

    const pattern = `%${q.replace(/%/g, "\\%").replace(/_/g, "\\_")}%`;

    const rows = await this.db
      .select({
        id: guideItems.id,
        title: guideItems.title,
        description: guideItems.description,
        type: guideItems.type,
        lat: guideItems.lat,
        lng: guideItems.lng,
        addressLabel: guideItems.addressLabel,
      })
      .from(guideItems)
      .where(
        and(
          eq(guideItems.cityId, cityId),
          eq(guideItems.published, true),
          or(
            ilike(guideItems.title, pattern),
            ilike(guideItems.description, pattern),
            ilike(guideItems.addressLabel, pattern),
            ilike(guideItems.searchDocument, pattern),
          ),
        ),
      )
      .limit(Math.min(Math.max(limit, 1), 50));

    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      description: r.description ?? null,
      type: r.type,
      lat: r.lat ?? null,
      lng: r.lng ?? null,
      addressLabel: r.addressLabel ?? null,
    }));
  }

  async resolveCityByCountryAndSlug(
    countryCode: string,
    citySlug: string,
  ): Promise<{ cityId: string; cityName: string; countryCode: string } | null> {
    const [row] = await this.db
      .select({
        cityId: cities.id,
        cityName: cities.name,
        countryCode: countries.code,
      })
      .from(cities)
      .innerJoin(countries, eq(cities.countryId, countries.id))
      .where(
        and(
          eq(countries.code, countryCode.toUpperCase()),
          eq(cities.slug, citySlug),
          isNotNull(cities.publishedAt),
        ),
      )
      .limit(1);

    if (!row) return null;
    return row;
  }

  async guideSearch(
    cityId: string,
    input: { sessionId?: string; message: string; locale?: string },
  ): Promise<{
    reply: string;
    items: Array<{ id: string; type: string; title: string }>;
    sessionId: string;
  }> {
    const message = input.message?.trim() ?? "";
    if (!message) {
      throw new BadRequestException("El mensaje no puede estar vacío");
    }

    const [cityRow] = await this.db
      .select({ id: cities.id })
      .from(cities)
      .where(and(eq(cities.id, cityId), isNotNull(cities.publishedAt)))
      .limit(1);

    if (!cityRow) {
      throw new NotFoundException("Ciudad no encontrada o no publicada");
    }

    let sessionId = input.sessionId?.trim();
    if (sessionId) {
      const [existing] = await this.db
        .select({ id: guideChatSessions.id })
        .from(guideChatSessions)
        .where(
          and(
            eq(guideChatSessions.id, sessionId),
            eq(guideChatSessions.cityId, cityId),
          ),
        )
        .limit(1);
      if (!existing) {
        throw new BadRequestException("Sesión no válida para esta ciudad");
      }
    } else {
      const [created] = await this.db
        .insert(guideChatSessions)
        .values({
          cityId,
          visitorToken: randomUUID().replace(/-/g, "").slice(0, 32),
        })
        .returning({ id: guideChatSessions.id });
      if (!created) throw new Error("No se pudo crear la sesión");
      sessionId = created.id;
    }

    await this.db.insert(guideChatMessages).values({
      sessionId: sessionId!,
      role: "user",
      content: message,
    });

    const hits = await this.searchInCity(cityId, message, 20);
    const items = hits.map((h) => ({
      id: h.id,
      type: h.type,
      title: h.title,
    }));

    let reply: string;
    if (items.length === 0) {
      reply =
        "No encontré coincidencias en esta ciudad para tu búsqueda. Prueba con otras palabras clave o explora el mapa y las listas.";
    } else if (items.length === 1) {
      reply = `Hay un resultado que encaja: «${items[0].title}».`;
    } else {
      reply = `Encontré ${items.length} resultados en esta ciudad. Revisa la lista debajo.`;
    }

    await this.db.insert(guideChatMessages).values({
      sessionId: sessionId!,
      role: "assistant",
      content: reply,
      matchedItemIds: hits.map((h) => h.id),
    });

    return { reply, items, sessionId: sessionId! };
  }
}
