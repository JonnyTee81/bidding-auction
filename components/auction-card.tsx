import Link from "next/link";
import { MapPin, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type AuctionCardProps = {
  title: string;
  category: string;
  location: string;
  bid: string;
  time: string;
  art: string;
  href?: string;
  unavailableReason?: string;
};

export function AuctionCard({ title, category, location, bid, time, art, href, unavailableReason }: AuctionCardProps) {
  const content = <>
    <div className={`card-art ${art}`}><Badge>{category}</Badge><div className="device" aria-hidden="true"><span className="device-stripe" /></div></div>
    <div className="card-body">
      <div className="card-meta"><span><MapPin size={13} aria-hidden="true" /> {location}</span><span>{category}</span></div>
      <h2>{title}</h2>
      <div className="card-footer"><div><span className="meta-label">Current bid</span><strong>{bid}</strong></div>{unavailableReason ? <span className="availability">{unavailableReason}</span> : <div className="time"><Timer size={14} aria-hidden="true" /><span>{time}</span></div>}</div>
    </div>
  </>;

  return href ? <Link className="auction-card" href={href}>{content}</Link> : <article className="auction-card auction-card-unavailable" aria-label={`${title}, ${unavailableReason}`}>{content}</article>;
}
