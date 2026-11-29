"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { AuctionCard } from "@/components/auction-card";
import { Input } from "@/components/ui/input";
import { filterAuctions, hasCatalogFilters, type CatalogFilters } from "@/lib/catalog";
import type { Auction } from "@/db/schema";

const artByCategory: Record<string, string> = { Workstation: "art-rack", Laptop: "art-laptop", Graphics: "art-gpu", Server: "art-rack" };
const formatCents = (cents: number) => `$${(cents / 100).toLocaleString("en-US")}`;
function formatRemaining(endsAt: Date, status: string) {
  if (status === "closed") return "Closed";
  const totalMinutes = Math.max(0, Math.floor((endsAt.getTime() - Date.now()) / 60000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  return days > 0 ? `${days}d ${hours}h` : `${hours}h ${totalMinutes % 60}m`;
}

function uniqueValues(auctions: Auction[], key: "category" | "condition" | "fulfillmentMethod") {
  return [...new Set(auctions.map((auction) => auction[key]))].sort();
}

export function Catalog({ auctions }: { auctions: Auction[] }) {
  const [filters, setFilters] = useState<CatalogFilters>({ closing: "all", price: "all" });
  const results = useMemo(() => filterAuctions(auctions, filters), [auctions, filters]);
  const update = (key: keyof CatalogFilters, value: string | undefined) => setFilters((current) => ({ ...current, [key]: value }));
  const reset = () => setFilters({ closing: "all", price: "all" });

  return <section aria-labelledby="auctions-heading">
    <div className="catalog-tools"><div><p className="eyebrow" id="auctions-heading">Auction catalog</p><p className="tool-count" aria-live="polite">{results.length} {results.length === 1 ? "lot" : "lots"} found</p></div>
      <label className="search-field"><Search size={17} aria-hidden="true" /><span className="sr-only">Search auctions</span><Input type="search" placeholder="Search title, model, category, or location" value={filters.query ?? ""} onChange={(event) => update("query", event.target.value)} /></label>
    </div>
    <div className="filter-bar" aria-label="Auction filters"><SlidersHorizontal size={16} aria-hidden="true" />
      <label>Category<select value={filters.category ?? "all"} onChange={(event) => update("category", event.target.value)}><option value="all">All categories</option>{uniqueValues(auctions, "category").map((value) => <option key={value}>{value}</option>)}</select></label>
      <label>Condition<select value={filters.condition ?? "all"} onChange={(event) => update("condition", event.target.value)}><option value="all">All conditions</option>{uniqueValues(auctions, "condition").map((value) => <option key={value}>{value}</option>)}</select></label>
      <label>Closing<select value={filters.closing ?? "all"} onChange={(event) => update("closing", event.target.value as CatalogFilters["closing"])}><option value="all">Any closing time</option><option value="soon">Closing within 48 hours</option><option value="later">Closing later</option></select></label>
      <label>Price<select value={filters.price ?? "all"} onChange={(event) => update("price", event.target.value as CatalogFilters["price"])}><option value="all">Any price</option><option value="under-1000">Under $1,000</option><option value="1000-2000">$1,000–$2,000</option><option value="over-2000">Over $2,000</option></select></label>
      <label>Fulfillment<select value={filters.fulfillment ?? "all"} onChange={(event) => update("fulfillment", event.target.value)}><option value="all">Any fulfillment</option>{uniqueValues(auctions, "fulfillmentMethod").map((value) => <option key={value}>{value}</option>)}</select></label>
    </div>
    {results.length === 0 ? <div className="empty-state" role="status"><p className="eyebrow">No matching auctions</p><h2>Try a broader search.</h2><p>There are no seeded lots matching those criteria. Reset the catalog to see every auction.</p><button className="button button-quiet" type="button" onClick={reset}>Reset search and filters</button></div> : <div className="auction-grid">{results.map((auction) => <AuctionCard key={auction.id} slug={auction.slug} title={auction.title} category={auction.category} condition={auction.condition} location={auction.location} bid={formatCents(auction.currentBidCents)} bidCount={auction.bidCount} time={formatRemaining(auction.endsAt, auction.status)} fulfillmentMethod={auction.fulfillmentMethod} status={auction.status as "active" | "closed"} art={artByCategory[auction.category] ?? "art-rack"} />)}</div>}
    {hasCatalogFilters(filters) && results.length > 0 ? <button className="reset-button" type="button" onClick={reset}>Reset filters</button> : null}
  </section>;
}
