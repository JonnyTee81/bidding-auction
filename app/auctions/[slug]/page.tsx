import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/components/site-header";
import { getAuctionBySlug } from "@/lib/auctions";

export const dynamic = "force-dynamic";

const formatCents = (cents: number) => `$${(cents / 100).toLocaleString("en-US")}`;

function formatRemaining(endsAt: Date) {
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

  return <div className="app-shell"><a className="skip-link" href="#main-content">Skip to main content</a><SiteHeader /><main id="main-content" className="content-wrap detail-page"><Link className="back-link" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to auctions</Link><div className="detail-grid"><div><div className="detail-art art-rack"><div className="device" aria-hidden="true"><span className="device-stripe" /></div><span className="art-note">Illustrative imagery</span></div><div className="detail-caption"><Badge>{auction.category}</Badge><span><MapPin size={14} aria-hidden="true" /> {auction.location}</span></div></div><div className="detail-copy"><p className="eyebrow">{isActive ? "Active auction" : "Auction closed"}</p><h1>{auction.title}</h1><p className="dek">{auction.description}</p><div className="spec-strip"><div><span className="meta-label">Condition</span><strong>{auction.condition}</strong></div><div><span className="meta-label">{isActive ? "Ends in" : "Ended"}</span><strong>{formatRemaining(auction.endsAt)}</strong></div><div><span className="meta-label">Bids</span><strong>{auction.bidCount}</strong></div></div>{isActive ? <div className="bid-panel"><div className="bid-heading"><span className="meta-label">Current bid</span><strong>{formatCents(auction.currentBidCents)}</strong></div><div className="minimum"><Timer size={15} aria-hidden="true" /> Next minimum bid {formatCents(nextBid)}</div><label htmlFor="bid-amount">Your maximum bid</label><input id="bid-amount" inputMode="decimal" placeholder={formatCents(nextBid)} disabled /><button className="button button-primary bid-button" type="button" disabled>Sign in to bid</button><p className="helper"><ShieldCheck size={14} aria-hidden="true" /> Bidding is server-validated and secure.</p></div> : <div className="bid-panel"><div className="bid-heading"><span className="meta-label">Final bid</span><strong>{formatCents(auction.currentBidCents)}</strong></div><p className="helper"><CheckCircle2 size={14} aria-hidden="true" /> This auction is closed and no longer accepting bids.</p></div>}<div className="status-note"><CheckCircle2 size={16} aria-hidden="true" /><span>{auction.condition} listing · {auction.fulfillmentMethod.toLowerCase()} available</span></div></div></div></main></div>;
}
