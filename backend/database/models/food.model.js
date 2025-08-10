import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  timestamp,
} from "drizzle-orm/pg-core";

export const foodTable = pgTable("foods", {
  id: serial("id").primaryKey(),

  name: text("name").notNull(),
  image_url: text("image_url"),
  rating: numeric("rating", { precision: 2, scale: 1 }).notNull(),

  restaurant_name: text("restaurant_name").notNull(),
  restaurant_logo_url: text("restaurant_logo_url"),
  restaurant_status: text("restaurant_status").notNull(),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
});
