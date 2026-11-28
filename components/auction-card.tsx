import Link from "next/link";
import { MapPin, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AuctionCard({ title, category, location, bid, time, art }: { title: string; category: string; location: string; bid: string; time: string; art: string }) {
  return <Link className="auction-card" href="/auctions/thinkstation-p620">
    <div className={`card-art ${art}`}><Badge>{category}</Badge><div className="device" aria-hidden="true"><span className="device-stripe" /></div></div>
    <div className="card-body">
      <div className="card-meta"><span><MapPin size={13} aria-hidden="true" /> {location}</span><span>{category}</span></div>
      <h2>{title}</h2>
      <div className="card-footer"><div><span className="meta-label">Current bid</span><strong>{bid}</strong></div><div className="time"><Timer size={14} aria-hidden="true" /><span>{time}</span></div></div>
    </div>
  </Link>;
}
