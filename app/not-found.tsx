import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return <main className="content-wrap not-found" role="main"><div className="not-found-card"><SearchX size={24} aria-hidden="true" /><p className="eyebrow">Auction not found</p><h1>That lot may have moved on.</h1><p>We couldn’t find an auction with that address. Return to the catalog to browse the current lots.</p><Link className="button button-primary" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to auctions</Link></div></main>;
}
