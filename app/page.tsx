import { Catalog } from "@/components/catalog";
import { SiteHeader } from "@/components/site-header";
import { getCatalogAuctions } from "@/lib/auctions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const auctions = await getCatalogAuctions();
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <SiteHeader />
    <main id="main-content" className="content-wrap">
      <section className="hero" aria-labelledby="page-title"><div><p className="eyebrow">Surplus, recirculated</p><h1 id="page-title">Good equipment<br /><em>deserves another run.</em></h1></div><p className="hero-copy">A considered marketplace for used and surplus computing equipment. Bid with context, buy with confidence.</p></section>
      <Catalog auctions={auctions} />
    </main>
    <footer className="site-footer"><div className="content-wrap footer-inner"><span>Auction House</span><span>Built for useful second lives.</span></div></footer>
  </div>;
}
