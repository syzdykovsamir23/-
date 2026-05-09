import { pgTable, serial, varchar, text, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";

export const menuItems = pgTable("menu_items", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  nativeName: varchar("native_name", { length: 255 }),
  category: varchar("category", { length: 100 }).notNull(),
  description: text("description").notNull(),
  priceKzt: integer("price_kzt").notNull(),
  isSpecialty: boolean("is_specialty").default(false).notNull(),
  available: boolean("available").default(true).notNull(),
  imageUrl: text("image_url").notNull(),
  spicy: boolean("spicy").default(false).notNull(),
});

export const reservations = pgTable("reservations", {
  id: serial("id").primaryKey(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 100 }).notNull(),
  date: varchar("date", { length: 50 }).notNull(),
  time: varchar("time", { length: 50 }).notNull(),
  guestsCount: integer("guests_count").notNull(),
  seatingPreference: varchar("seating_preference", { length: 100 }).notNull(),
  notes: text("notes"),
  status: varchar("status", { length: 50 }).default("Confirmed").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  authorName: varchar("author_name", { length: 255 }).notNull(),
  rating: integer("rating").notNull(),
  text: text("text").notNull(),
  recommendedDish: varchar("recommended_dish", { length: 255 }),
  visitType: varchar("visit_type", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 100 }).notNull(),
  address: text("address"),
  orderType: varchar("order_type", { length: 50 }).notNull(),
  items: json("items").notNull(),
  totalPriceKzt: integer("total_price_kzt").notNull(),
  status: varchar("status", { length: 50 }).default("Preparing").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  questionType: varchar("question_type", { length: 100 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
