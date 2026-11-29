import { desc, eq } from "drizzle-orm";
import { auctionPhotos, auctions, type Auction } from "@/db/schema";
import { db, usesDemoCatalog } from "@/lib/db";
import { demoAuctions } from "@/lib/demo-auctions";

export async function getActiveAuctions(): Promise<Auction[]> {
  if (usesDemoCatalog) return demoAuctions.filter((auction) => auction.status === "active");
  return db.select().from(auctions).where(eq(auctions.status, "active")).orderBy(desc(auctions.endsAt));
}

export async function getCatalogAuctions(): Promise<Auction[]> {
  if (usesDemoCatalog) return demoAuctions;
  return db.select().from(auctions).orderBy(desc(auctions.endsAt));
}

export async function getAuctionBySlug(slug: string) {
  if (usesDemoCatalog) return demoAuctions.find((auction) => auction.slug === slug) ?? null;
  const [auction] = await db.select().from(auctions).where(eq(auctions.slug, slug)).limit(1);
  if (!auction) return null;
  const photos = await db.select().from(auctionPhotos).where(eq(auctionPhotos.auctionId, auction.id)).orderBy(auctionPhotos.displayOrder);
  return { ...auction, photos };
}
