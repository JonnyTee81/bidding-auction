import "dotenv/config";
import { sql } from "drizzle-orm";
import { auctionPhotos, auctions } from "../db/schema";
import { db } from "../lib/db";

const now = new Date("2026-11-28T18:00:00.000Z");
const seedAuctions = [
  { slug: "thinkstation-p620", title: "Lenovo ThinkStation P620", category: "Workstation", condition: "Good", description: "A powerful single-socket workstation with room to grow. Professionally decommissioned and inspected for its next useful run.", location: "Chicago, IL", fulfillmentMethod: "Pickup or insured shipping", startingBidCents: 98000, minimumBidIncrementCents: 2500, currentBidCents: 124000, bidCount: 14, startsAt: new Date("2026-11-27T18:00:00.000Z"), endsAt: new Date("2026-12-01T02:42:00.000Z"), status: "active", photo: "seed/thinkstation-p620" },
  { slug: "precision-5680", title: "Dell Precision 5680 Mobile", category: "Laptop", condition: "Very good", description: "A thin mobile workstation with a bright display and a clean, tested installation.", location: "Austin, TX", fulfillmentMethod: "Insured shipping", startingBidCents: 65000, minimumBidIncrementCents: 5000, currentBidCents: 84000, bidCount: 9, startsAt: new Date("2026-11-28T18:00:00.000Z"), endsAt: new Date("2026-12-03T22:00:00.000Z"), status: "active", photo: "seed/precision-5680" },
  { slug: "rtx-a6000", title: "NVIDIA RTX A6000 48GB", category: "Graphics", condition: "Good", description: "Professional graphics card pulled from a working render node and inspected before listing.", location: "Boston, MA", fulfillmentMethod: "Insured shipping", startingBidCents: 140000, minimumBidIncrementCents: 10000, currentBidCents: 168000, bidCount: 11, startsAt: new Date("2026-11-29T18:00:00.000Z"), endsAt: new Date("2026-12-07T05:00:00.000Z"), status: "active", photo: "seed/rtx-a6000" },
  { slug: "poweredge-r740", title: "Dell PowerEdge R740", category: "Server", condition: "Used", description: "A rack server from a retired lab environment. Sold as a single indivisible lot with rails included.", location: "Denver, CO", fulfillmentMethod: "Pickup only", startingBidCents: 70000, minimumBidIncrementCents: 5000, currentBidCents: 112000, bidCount: 17, startsAt: new Date("2026-11-10T18:00:00.000Z"), endsAt: new Date("2026-11-17T18:00:00.000Z"), status: "closed", photo: "seed/poweredge-r740" },
];

export async function seed() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`TRUNCATE TABLE ${auctionPhotos}, ${auctions} CASCADE`);
    for (const auction of seedAuctions) {
      const { photo, ...auctionValues } = auction;
      const [inserted] = await tx.insert(auctions).values({ ...auctionValues, createdAt: now, updatedAt: now }).returning({ id: auctions.id });
      await tx.insert(auctionPhotos).values({ auctionId: inserted.id, storageKey: photo, altText: `${auction.title} reference image`, displayOrder: 0 });
    }
  });
  console.log(`Seeded ${seedAuctions.length} auctions (3 active, 1 closed).`);
}

if (process.argv[1]?.endsWith("scripts/seed.ts")) void seed();
