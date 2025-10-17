import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const loads = pgTable("loads", {
  id: varchar("id").primaryKey(),
  loadBoard: text("load_board").notNull(),
  broker: text("broker").notNull(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  equipmentType: text("equipment_type").notNull(),
  weight: integer("weight").notNull(),
  rate: integer("rate").notNull(),
  distance: integer("distance").notNull(),
  status: text("status").notNull(),
  postedTime: text("posted_time").notNull(),
  scrapedAt: timestamp("scraped_at").notNull().defaultNow(),
});

export const insertLoadSchema = createInsertSchema(loads).omit({
  scrapedAt: true,
});

export type InsertLoad = z.infer<typeof insertLoadSchema>;
export type Load = typeof loads.$inferSelect;
