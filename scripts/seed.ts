import "dotenv/config";
import { sql } from "drizzle-orm";
import { auctionPhotos, auctions } from "../db/schema";
import { db } from "../lib/db";
import { demoAuctions } from "../lib/demo-auctions";

export async function seed() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`TRUNCATE TABLE ${auctionPhotos}, ${auctions} CASCADE`);
    for (const auction of demoAuctions) {
      const { photos, ...auctionValues } = auction;
      const [inserted] = await tx.insert(auctions).values(auctionValues).returning({ id: auctions.id });
      await tx.insert(auctionPhotos).values(photos.map((photo) => ({ ...photo, auctionId: inserted.id })));
    }
  });
  console.log(`Seeded ${demoAuctions.length} auctions (3 active, 1 closed).`);
}

if (process.argv[1]?.endsWith("scripts/seed.ts")) void seed();
