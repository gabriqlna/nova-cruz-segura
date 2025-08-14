import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const riskLevelEnum = pgEnum("risk_level", ["low", "medium", "high"]);
export const categoryEnum = pgEnum("category", ["transito", "comunidade", "procurado"]);

export const neighborhoods = pgTable("neighborhoods", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  riskLevel: riskLevelEnum("risk_level").notNull().default("low"),
});

export const reports = pgTable("reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  neighborhood: text("neighborhood").notNull(),
  description: text("description").notNull(),
  category: categoryEnum("category").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const wantedPersons = pgTable("wanted_persons", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  crime: text("crime").notNull(),
  photoUrl: text("photo_url").notNull(),
  lastSeen: text("last_seen").notNull(),
  captured: boolean("captured").notNull().default(false),
});

export const insertNeighborhoodSchema = createInsertSchema(neighborhoods).omit({
  id: true,
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
});

export const insertWantedPersonSchema = createInsertSchema(wantedPersons).omit({
  id: true,
});

export type InsertNeighborhood = z.infer<typeof insertNeighborhoodSchema>;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type InsertWantedPerson = z.infer<typeof insertWantedPersonSchema>;

export type Neighborhood = typeof neighborhoods.$inferSelect;
export type Report = typeof reports.$inferSelect;
export type WantedPerson = typeof wantedPersons.$inferSelect;

export type RiskLevel = "low" | "medium" | "high";
export type Category = "transito" | "comunidade" | "procurado";
