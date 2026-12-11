import { pgTable, uuid, text, boolean, timestamp, jsonb, serial, integer, index } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const qrCodes = pgTable("qr_codes", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: text("type", { enum: ["url", "menu", "vcard", "links"] }).notNull(),
  title: text("title").notNull(),
  data: jsonb("data").notNull(),
  fgColor: text("fg_color").notNull().default("#000000"),
  bgColor: text("bg_color").notNull().default("#ffffff"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const scans = pgTable("scans", {
  id: serial("id").primaryKey(),
  qrId: uuid("qr_id").notNull().references(() => qrCodes.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  country: text("country"),
  city: text("city"),
  device: text("device"),
  os: text("os"),
  referrer: text("referrer"),
}, (t) => [index("scans_qr_created_idx").on(t.qrId, t.createdAt)]);
