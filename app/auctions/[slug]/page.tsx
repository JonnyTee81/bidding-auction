import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck, Timer } from "lucide-react";
import { AuctionGallery } from "@/components/auction-gallery";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/components/site-header";
import { getAuctionDetailContent } from "@/lib/auction-detail";
import { getAuctionBySlug } from "@/lib/auctions";

export const dynamic = "force-dynamic";

const formatCents = (cents: number) => `$${(cents / 100).toLocaleString("en-US")}`;

function formatRemaining(endsAt: Date, status: string) {
  if (status === "closed") return "Closed";
  const totalMinutes = Math.max(0, Math.floor((endsAt.getTime() - Date.now()) / 60000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  return days > 0 ? `${days}d ${hours}h` : `${hours}h ${totalMinutes % 60}m`;
}

export default async function AuctionDetailPage({ params }: { params: { slug: string } }) {
  const auction = await getAuctionBySlug(params.slug);
  if (!auction) notFound();
  const isActive = auction.status === "active";
  const nextBid = auction.currentBidCents + auction.minimumBidIncrementCents;
  const detail = getAuctionDetailContent(auction.slug);

  return <div className="app-shell"><a className="skip-link" href="#main-content">Skip to main content</a><SiteHeader /><main id="main-content" className="content-wrap detail-page"><Link className="back-link" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to auctions</Link><div className="detail-grid"><div><AuctionGallery title={auction.title} photos={auction.photos} /><div className="detail-caption"><Badge>{auction.category}</Badge><span><MapPin size={14} aria-hidden="true" /> {auction.location}</span></div></div><div className="detail-copy"><p className="eyebrow">{isActive ? "Active auction" : "Auction closed"}</p><h1>{auction.title}</h1><p className="dek">{auction.description}</p><div className="spec-strip"><div><span className="meta-label">Condition</span><strong>{auction.condition}</strong></div><div><span className="meta-label">{isActive ? "Ends in" : "Ended"}</span><strong>{formatRemaining(auction.endsAt, auction.status)}</strong></div><div><span className="meta-label">Bids</span><strong>{auction.bidCount}</strong></div></div><div className="bid-panel" aria-labelledby="bid-panel-title"><div className="bid-heading"><span className="meta-label" id="bid-panel-title">{isActive ? "Current bid" : "Final bid"}</span><strong>{formatCents(auction.currentBidCents)}</strong></div>{isActive ? <><div className="minimum"><Timer size={15} aria-hidden="true" /> Next minimum bid {formatCents(nextBid)}</div><p className="panel-message">Real bidding isn’t available yet. This read-only preview does not accept, save, or simulate bids.</p><button className="button button-primary bid-button" type="button" disabled aria-disabled="true">Bidding coming in Milestone 2</button><p className="helper"><ShieldCheck size={14} aria-hidden="true" /> Auction timing and bid validity will be enforced server-side when bidding launches.</p></> : <p className="panel-message closed-message"><CheckCircle2 size={15} aria-hidden="true" /> This auction is closed and no longer accepting bids.</p>}</div><div className="status-note"><CheckCircle2 size={16} aria-hidden="true" /><span>{auction.condition} listing · {auction.fulfillmentMethod.toLowerCase()} available</span></div></div></div><div className="detail-sections"><section aria-labelledby="lot-information"><p className="eyebrow">Lot information</p><h2 id="lot-information">Specifications</h2><dl className="spec-list">{detail.specifications.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section><section aria-labelledby="bid-history"><p className="eyebrow">Public history</p><h2 id="bid-history">Bid history</h2><div className="history-list">{detail.history.map((bid) => <div className="history-row" key={`${bid.bidder}-${bid.amountCents}`}><span><strong>{bid.bidder}</strong><small>{bid.time}</small></span><strong>{formatCents(bid.amountCents)}</strong></div>)}</div><p className="section-note">Bidder handles are anonymized. This public preview does not expose participant identity.</p></section><section aria-labelledby="fulfillment"><p className="eyebrow">Fulfillment</p><h2 id="fulfillment">Getting the lot</h2><p className="fulfillment-copy">{auction.fulfillmentMethod} from {auction.location}. Final fulfillment details are confirmed with the winning participant after the auction closes.</p><Link className="text-link" href="/how-it-works">How the marketplace works <span aria-hidden="true">→</span></Link></section></div></main></div>;
}
