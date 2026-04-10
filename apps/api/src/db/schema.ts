import {
  boolean,
  doublePrecision,
  pgEnum,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const guideItemTypeEnum = pgEnum("guide_item_type", [
  "business",
  "event",
  "promotion",
  "area",
]);

export const countries = pgTable("countries", {
  id: uuid("id").defaultRandom().primaryKey(),
  code: varchar("code", { length: 8 }).notNull().unique(),
  name: text("name").notNull(),
  slug: varchar("slug", { length: 64 }),
});

export const cities = pgTable(
  "cities",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    countryId: uuid("country_id")
      .notNull()
      .references(() => countries.id),
    slug: varchar("slug", { length: 128 }).notNull(),
    name: text("name").notNull(),
    summary: text("summary"),
    centerLat: doublePrecision("center_lat").notNull(),
    centerLng: doublePrecision("center_lng").notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (t) => [unique("cities_country_slug_uniq").on(t.countryId, t.slug)],
);

export const guideItems = pgTable("guide_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  cityId: uuid("city_id")
    .notNull()
    .references(() => cities.id, { onDelete: "cascade" }),
  businessId: uuid("business_id"),
  type: guideItemTypeEnum("type").notNull().default("business"),
  title: text("title").notNull(),
  description: text("description"),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),
  addressLabel: text("address_label"),
  searchDocument: text("search_document"),
  published: boolean("published").notNull().default(true),
});

export const guideChatSessions = pgTable("guide_chat_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  cityId: uuid("city_id")
    .notNull()
    .references(() => cities.id, { onDelete: "cascade" }),
  visitorToken: varchar("visitor_token", { length: 128 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const guideChatMessages = pgTable("guide_chat_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: uuid("session_id")
    .notNull()
    .references(() => guideChatSessions.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 16 }).notNull(),
  content: text("content").notNull(),
  matchedItemIds: uuid("matched_item_ids").array(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
