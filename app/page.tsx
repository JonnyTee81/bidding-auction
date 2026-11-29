import { Search } from "lucide-react";
import { AuctionCard } from "@/components/auction-card";
import { SiteHeader } from "@/components/site-header";
import { Input } from "@/components/ui/input";
import { getActiveAuctions } from "@/lib/auctions";

export const dynamic = "force-dynamic";

const artByCategory: Record<string, string> = { Workstation: "art-rack", Laptop: "art-laptop", Graphics: "art-gpu", Server: "art-rack" };

function formatRemaining(endsAt: Date) {
  const totalMinutes = Math.max(0, Math.floor((endsAt.getTime() - Date.now()) / 60000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  return days > 0 ? `${days}d ${hours}h` : `${hours}h ${totalMinutes % 60}m`;
}

const formatCents = (cents: number) => `$${(cents / 100).toLocaleString("en-US")}`;

export default async function HomePage() {
  const auctions = await getActiveAuctions();
  const actionableSlug = "thinkstation-p620";
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <SiteHeader />
    <main id="main-content" className="content-wrap">
      <section className="hero" aria-labelledby="page-title"><div><p className="eyebrow">Surplus, recirculated</p><h1 id="page-title">Good equipment<br /><em>deserves another run.</em></h1></div><p className="hero-copy">A considered marketplace for used and surplus computing equipment. Bid with context, buy with confidence.</p></section>
      <section aria-labelledby="auctions-heading">
        <div className="catalog-tools"><div><p className="eyebrow" id="auctions-heading">Open auctions</p><p className="tool-count">{auctions.length} {auctions.length === 1 ? "lot" : "lots"} currently bidding</p></div><label className="search-field"><Search size={17} aria-hidden="true" /><span className="sr-only">Search auctions</span><Input type="search" placeholder="Search arrives with the catalog" disabled aria-describedby="search-note" /></label></div>
        <p className="control-note" id="search-note">Search and filters will be available with the seeded catalog.</p>
        <div className="auction-grid">{auctions.map((auction) => <AuctionCard key={auction.id} slug={auction.slug} title={auction.title} category={auction.category} location={auction.location} bid={formatCents(auction.currentBidCents)} time={formatRemaining(auction.endsAt)} art={artByCategory[auction.category] ?? "art-rack"} href={auction.slug === actionableSlug ? `/auctions/${auction.slug}` : undefined} unavailableReason={auction.slug === actionableSlug ? undefined : "Detail coming soon"} />)}</div>
      </section>
    </main>
    <footer className="site-footer"><div className="content-wrap footer-inner"><span>Auction House</span><span>Built for useful second lives.</span></div></footer>
  </div>;
}
