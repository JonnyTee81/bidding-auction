import { desc, eq } from "drizzle-orm";
import { auctionPhotos, auctions, type Auction } from "@/db/schema";
import { db } from "@/lib/db";

export async function getActiveAuctions(): Promise<Auction[]> {
  return db.select().from(auctions).where(eq(auctions.status, "active")).orderBy(desc(auctions.endsAt));
}

export async function getCatalogAuctions(): Promise<Auction[]> {
  return db.select().from(auctions).orderBy(desc(auctions.endsAt));
}

export async function getAuctionBySlug(slug: string) {
  const [auction] = await db.select().from(auctions).where(eq(auctions.slug, slug)).limit(1);
  if (!auction) return null;
  const photos = await db.select().from(auctionPhotos).where(eq(auctionPhotos.auctionId, auction.id)).orderBy(auctionPhotos.displayOrder);
  return { ...auction, photos };
}
