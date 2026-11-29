"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="content-wrap error-state" role="alert"><p className="eyebrow">Catalog unavailable</p><h1>We couldn’t load the auctions.</h1><p>Something interrupted the catalog request. Try again, or come back shortly.</p><button className="button button-primary" type="button" onClick={() => reset()}>Try again</button></main>;
}
