import assert from "node:assert/strict";
import test from "node:test";
import { filterAuctions } from "../lib/catalog";
import { demoAuctions } from "../lib/demo-auctions";
import type { Auction } from "../db/schema";

const makeAuction = (overrides: Partial<Auction>): Auction => ({ id: "id", slug: "lot", title: "ThinkStation P620", category: "Workstation", condition: "Good", description: "", location: "Chicago, IL", fulfillmentMethod: "Pickup or insured shipping", startingBidCents: 50000, minimumBidIncrementCents: 2500, currentBidCents: 120000, bidCount: 3, startsAt: new Date("2026-11-28T00:00:00Z"), endsAt: new Date("2026-12-01T00:00:00Z"), status: "active", createdAt: new Date(), updatedAt: new Date(), ...overrides });
const auctions = [makeAuction({ slug: "thinkstation", title: "Lenovo ThinkStation P620" }), makeAuction({ slug: "poweredge", title: "Dell PowerEdge R740", category: "Server", condition: "Used", location: "Denver, CO", fulfillmentMethod: "Pickup only", status: "closed", endsAt: new Date("2026-11-17T00:00:00Z"), currentBidCents: 220000 })];

test("searches title, category, and location", () => {
  assert.deepEqual(filterAuctions(auctions, { query: "Denver" }).map((auction) => auction.slug), ["poweredge"]);
  assert.deepEqual(filterAuctions(auctions, { query: "server" }).map((auction) => auction.slug), ["poweredge"]);
  assert.deepEqual(filterAuctions(auctions, { query: "P620" }).map((auction) => auction.slug), ["thinkstation"]);
});

test("combines filters and returns an empty result safely", () => {
  assert.deepEqual(filterAuctions(auctions, { category: "Workstation", price: "over-2000" }).map((auction) => auction.slug), []);
  assert.deepEqual(filterAuctions(auctions, { closing: "soon" }, new Date("2026-11-29T00:00:00Z")).map((auction) => auction.slug), ["thinkstation"]);
});

test("filters condition and fulfillment values", () => {
  assert.deepEqual(filterAuctions(auctions, { condition: "Good" }).map((auction) => auction.slug), ["thinkstation"]);
  assert.deepEqual(filterAuctions(auctions, { fulfillment: "Pickup only" }).map((auction) => auction.slug), ["poweredge"]);
});

test("separates closing windows and price boundaries", () => {
  const now = new Date("2026-11-29T00:00:00Z");
  const laterAuction = makeAuction({ slug: "later", endsAt: new Date("2026-12-05T00:00:00Z"), currentBidCents: 200000 });
  const boundaryAuctions = [...auctions, laterAuction];

  assert.deepEqual(filterAuctions(boundaryAuctions, { closing: "later" }, now).map((auction) => auction.slug), ["later"]);
  assert.deepEqual(filterAuctions(boundaryAuctions, { price: "under-1000" }).map((auction) => auction.slug), []);
  assert.deepEqual(filterAuctions(boundaryAuctions, { price: "1000-2000" }).map((auction) => auction.slug), ["thinkstation", "later"]);
  assert.deepEqual(filterAuctions(boundaryAuctions, { price: "over-2000" }).map((auction) => auction.slug), ["poweredge"]);
});

test("bundled demo catalog covers active and closed states", () => {
  assert.equal(demoAuctions.length, 4);
  assert.equal(demoAuctions.filter((auction) => auction.status === "active").length, 3);
  assert.equal(demoAuctions.find((auction) => auction.slug === "poweredge-r740")?.photos.length, 1);
});
