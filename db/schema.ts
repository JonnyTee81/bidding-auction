import { integer, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

export const auctions = pgTable("auctions", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  condition: text("condition").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  fulfillmentMethod: text("fulfillment_method").notNull(),
  startingBidCents: integer("starting_bid_cents").notNull(),
  currentBidCents: integer("current_bid_cents").notNull(),
  bidCount: integer("bid_count").notNull().default(0),
  startsAt: timestamp("starts_at", { withTimezone: true, mode: "date" }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true, mode: "date" }).notNull(),
  status: text("status").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (table) => ({ slugIndex: uniqueIndex("auctions_slug_idx").on(table.slug) }));

export const auctionPhotos = pgTable("auction_photos", {
  id: uuid("id").primaryKey().defaultRandom(),
  auctionId: uuid("auction_id").notNull().references(() => auctions.id, { onDelete: "cascade" }),
  storageKey: text("storage_key").notNull(),
  altText: text("alt_text").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
});

export type Auction = typeof auctions.$inferSelect;
