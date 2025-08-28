import { pgTable, text, serial, integer, boolean, uuid, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const movies = pgTable("movies", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  poster: text("poster").notNull(),
  downloadLink: text("download_link").notNull(),
  genre: text("genre").notNull(),
  releaseDate: text("release_date").notNull(),
  stars: text("stars").array().notNull().default(sql`'{}'`),
  runtime: text("runtime").notNull(),
  rating: decimal("rating", { precision: 3, scale: 1 }).notNull().default("0.0"),
  category: text("category").notNull(),
  description: text("description"),
  popularity: integer("popularity").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().default(sql`now()`),
});

export const comments = pgTable("comments", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  movieId: uuid("movie_id").notNull().references(() => movies.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
});

export const websiteSettings = pgTable("website_settings", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().default("Yoruba Cinemax"),
  tagline: text("tagline").notNull().default("Nigeria's Premier Yoruba Movie Destination"),
  adminPassword: text("admin_password").notNull().default("Ademola5569"),
  contactEmail: text("contact_email").notNull().default("contact@yorubacinemax.com"),
  advertiseEmail: text("advertise_email").notNull().default("advertise@yorubacinemax.com"),
  copyrightYear: integer("copyright_year").notNull().default(2025),
  facebookUrl: text("facebook_url").default(""),
  twitterUrl: text("twitter_url").default(""),
  instagramUrl: text("instagram_url").default(""),
  youtubeUrl: text("youtube_url").default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().default(sql`now()`),
});

export const insertMovieSchema = createInsertSchema(movies);
export const insertCommentSchema = createInsertSchema(comments);
export const insertWebsiteSettingsSchema = createInsertSchema(websiteSettings);

export type Movie = typeof movies.$inferSelect;
export type InsertMovie = z.infer<typeof insertMovieSchema>;
export type Comment = typeof comments.$inferSelect;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type WebsiteSettings = typeof websiteSettings.$inferSelect;
export type InsertWebsiteSettings = z.infer<typeof insertWebsiteSettingsSchema>;
