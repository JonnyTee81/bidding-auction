import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";
import { Alert } from "@/components/ui/status";

export function PlaceholderPage({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <main id="main-content" className="content-wrap placeholder-page">
      <Link className="back-link" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to auctions</Link>
      <section className="placeholder-card" aria-labelledby="placeholder-title">
        <Construction size={28} aria-hidden="true" />
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="placeholder-title">{title}</h1>
        <p>{description}</p>
        <Alert>This area is intentionally limited to a preview until a later milestone.</Alert>
      </section>
    </main>
  </div>;
}
