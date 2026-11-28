import { Search } from "lucide-react";
import { AuctionCard } from "@/components/auction-card";
import { SiteHeader } from "@/components/site-header";
import { Input } from "@/components/ui/input";

const auctions = [
  { title: "Lenovo ThinkStation P620", category: "Workstation", location: "Chicago, IL", bid: "$1,240", time: "8h 42m", art: "art-rack", href: "/auctions/thinkstation-p620" },
  { title: "Dell Precision 5680 Mobile", category: "Laptop", location: "Austin, TX", bid: "$840", time: "2d 4h", art: "art-laptop", unavailableReason: "Detail coming soon" },
  { title: "NVIDIA RTX A6000 48GB", category: "Graphics", location: "Boston, MA", bid: "$1,680", time: "4d 11h", art: "art-gpu", unavailableReason: "Detail coming soon" },
];

export default function HomePage() {
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <SiteHeader />
    <main id="main-content" className="content-wrap">
      <section className="hero" aria-labelledby="page-title">
        <div><p className="eyebrow">Surplus, recirculated</p><h1 id="page-title">Good equipment<br /><em>deserves another run.</em></h1></div>
        <p className="hero-copy">A considered marketplace for used and surplus computing equipment. Bid with context, buy with confidence.</p>
      </section>
      <section aria-labelledby="auctions-heading">
        <div className="catalog-tools">
          <div><p className="eyebrow" id="auctions-heading">Open auctions</p><p className="tool-count">12 lots currently bidding</p></div>
          <label className="search-field">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search auctions</span>
            <Input type="search" placeholder="Search arrives with the catalog" disabled aria-describedby="search-note" />
          </label>
        </div>
        <p className="control-note" id="search-note">Search and filters will be available with the seeded catalog.</p>
        <div className="auction-grid">{auctions.map((auction) => <AuctionCard key={auction.title} {...auction} />)}</div>
      </section>
    </main>
    <footer className="site-footer"><div className="content-wrap footer-inner"><span>Auction House</span><span>Built for useful second lives.</span></div></footer>
  </div>;
}
