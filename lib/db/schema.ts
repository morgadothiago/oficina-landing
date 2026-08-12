import {
  integer,
  jsonb,
  pgTable,
  serial,
  smallint,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// Linha única (id sempre 1) com os dados institucionais da oficina.
export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  phoneDisplay: text("phone_display").notNull(),
  phoneDigits: text("phone_digits").notNull(),
  whatsappDigits: text("whatsapp_digits").notNull(),
  email: text("email").notNull(),
  address: text("address").notNull(),
  mapsEmbedSrc: text("maps_embed_src").notNull(),
  hours: jsonb("hours").$type<{ days: string; time: string }[]>().notNull(),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  value: text("value").notNull(),
  label: text("label").notNull(),
  order: integer("order").default(0).notNull(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  // union validado via zod na Server Action, não em enum de banco —
  // facilita adicionar ícone novo sem migration.
  icon: text("icon").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  car: text("car").notNull(),
  quote: text("quote").notNull(),
  rating: smallint("rating").notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const galleryImages = pgTable("gallery_images", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  // pathname do blob, necessário pra deletar via del() depois.
  pathname: text("pathname").notNull(),
  alt: text("alt"),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type SiteSettings = typeof siteSettings.$inferSelect;
export type Stat = typeof stats.$inferSelect;
export type ServiceRow = typeof services.$inferSelect;
export type TestimonialRow = typeof testimonials.$inferSelect;
export type GalleryImage = typeof galleryImages.$inferSelect;
export type User = typeof users.$inferSelect;
