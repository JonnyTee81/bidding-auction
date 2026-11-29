import assert from "node:assert/strict";
import test from "node:test";
import { filterAuctions } from "../lib/catalog";
import { demoAuctions } from "../lib/demo-auctions";
import type { Auction } from "../db/schema";

const makeAuction = (overrides: Partial<Auction>): Auction => ({ id: "id", slug: "lot", title: "ThinkStation P620", category: "Workstation", condition: "Good", description: "", location: "Chicago, IL", fulfillmentMethod: "Pickup or insured shipping", startingBidCents: 50000, minimumBidIncrementCents: 2500, currentBidCents: 120000, bidCount: 3, startsAt: new Date("2026-11-28T00:00:00Z"), endsAt: new Date("2026-12-01T00:00:00Z"), status: "active", createdAt: new Date(), updatedAt: new Date(), ...overrides });
const auctions = [makeAuction({ slug: "thinkstation", title: "Lenovo ThinkStation P620" }), makeAuction({ slug: "poweredge", title: "Dell PowerEdge R740", category: "Server", location: "Denver, CO", status: "closed", endsAt: new Date("2026-11-17T00:00:00Z"), currentBidCents: 220000 })];

test("searches title, category, and location", () => {
  assert.deepEqual(filterAuctions(auctions, { query: "Denver" }).map((auction) => auction.slug), ["poweredge"]);
  assert.deepEqual(filterAuctions(auctions, { query: "server" }).map((auction) => auction.slug), ["poweredge"]);
  assert.deepEqual(filterAuctions(auctions, { query: "P620" }).map((auction) => auction.slug), ["thinkstation"]);
});

test("combines filters and returns an empty result safely", () => {
  assert.deepEqual(filterAuctions(auctions, { category: "Workstation", price: "over-2000" }).map((auction) => auction.slug), []);
  assert.deepEqual(filterAuctions(auctions, { closing: "soon" }, new Date("2026-11-29T00:00:00Z")).map((auction) => auction.slug), ["thinkstation"]);
});

test("bundled demo catalog covers active and closed states", () => {
  assert.equal(demoAuctions.length, 4);
  assert.equal(demoAuctions.filter((auction) => auction.status === "active").length, 3);
  assert.equal(demoAuctions.find((auction) => auction.slug === "poweredge-r740")?.photos.length, 1);
});
