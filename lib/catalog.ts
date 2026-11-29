import type { Auction } from "@/db/schema";

export type CatalogFilters = {
  query?: string;
  category?: string;
  condition?: string;
  closing?: "all" | "soon" | "later";
  price?: "all" | "under-1000" | "1000-2000" | "over-2000";
  fulfillment?: string;
};

const normalize = (value: string) => value.trim().toLocaleLowerCase();

export function filterAuctions(auctions: Auction[], filters: CatalogFilters, now = new Date()): Auction[] {
  const query = normalize(filters.query ?? "");
  const soon = now.getTime() + 48 * 60 * 60 * 1000;

  return auctions.filter((auction) => {
    // Seeded manufacturer/model text lives in the title until the listing schema grows a dedicated model field.
    const searchable = [auction.title, auction.slug, auction.category, auction.location].map(normalize).join(" ");
    const price = auction.currentBidCents / 100;
    const matchesQuery = !query || searchable.includes(query);
    const matchesCategory = !filters.category || filters.category === "all" || auction.category === filters.category;
    const matchesCondition = !filters.condition || filters.condition === "all" || auction.condition === filters.condition;
    const matchesFulfillment = !filters.fulfillment || filters.fulfillment === "all" || auction.fulfillmentMethod === filters.fulfillment;
    const matchesClosing = !filters.closing || filters.closing === "all"
      || (filters.closing === "soon" && auction.status === "active" && auction.endsAt.getTime() <= soon)
      || (filters.closing === "later" && auction.status === "active" && auction.endsAt.getTime() > soon);
    const matchesPrice = !filters.price || filters.price === "all"
      || (filters.price === "under-1000" && price < 1000)
      || (filters.price === "1000-2000" && price >= 1000 && price <= 2000)
      || (filters.price === "over-2000" && price > 2000);

    return matchesQuery && matchesCategory && matchesCondition && matchesFulfillment && matchesClosing && matchesPrice;
  });
}

export function hasCatalogFilters(filters: CatalogFilters) {
  return Object.values(filters).some((value) => value && value !== "all");
}
