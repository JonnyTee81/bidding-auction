import assert from "node:assert/strict";
import { test } from "node:test";
import { getActiveAuctions, getAuctionBySlug } from "../lib/auctions";

test("seed data includes three active auctions", async () => {
  const active = await getActiveAuctions();
  assert.equal(active.length, 3);
  assert.ok(active.every((auction) => auction.status === "active"));
  assert.ok(active.every((auction) => Number.isInteger(auction.currentBidCents)));
  assert.ok(active.every((auction) => Number.isInteger(auction.minimumBidIncrementCents)));
});

test("seed data includes a readable closed auction", async () => {
  const closed = await getAuctionBySlug("poweredge-r740");
  assert.equal(closed?.status, "closed");
  assert.equal(closed?.photos.length, 1);
});
