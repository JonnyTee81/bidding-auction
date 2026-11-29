import Link from "next/link";
import { MapPin, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type AuctionCardProps = { slug: string; title: string; category: string; condition: string; location: string; bid: string; bidCount: number; time: string; fulfillmentMethod: string; status: "active" | "closed"; art: string };

export function AuctionCard({ slug, title, category, condition, location, bid, bidCount, time, fulfillmentMethod, status, art }: AuctionCardProps) {
  const isClosed = status === "closed";
  return <Link className={`auction-card ${isClosed ? "auction-card-closed" : ""}`} href={`/auctions/${slug}`}>
    <div className={`card-art ${art}`}><Badge>{category}</Badge><div className="device" aria-hidden="true"><span className="device-stripe" /></div></div>
    <div className="card-body"><div className="card-meta"><span><MapPin size={13} aria-hidden="true" /> {location}</span><span>{condition}</span></div><h2>{title}</h2>
      <div className="card-details"><span>{fulfillmentMethod}</span><span>{bidCount} {bidCount === 1 ? "bid" : "bids"}</span></div>
      <div className="card-footer"><div><span className="meta-label">{isClosed ? "Final bid" : "Current bid"}</span><strong>{bid}</strong></div><div className={isClosed ? "closed-status" : "time"}><Timer size={14} aria-hidden="true" /><span>{isClosed ? "Auction closed" : `${time} left`}</span></div></div>
    </div>
  </Link>;
}
