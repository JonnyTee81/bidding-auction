"use client";

import { useState } from "react";
import type { AuctionPhoto } from "@/db/schema";

const artVariants = ["art-rack", "art-laptop", "art-gpu", "art-rack"];

export function AuctionGallery({ title, photos }: { title: string; photos: AuctionPhoto[] }) {
  const [selected, setSelected] = useState(0);
  const current = photos[selected] ?? photos[0];
  if (!current) return <div className="detail-art art-rack" aria-label={`${title} illustrative image`} />;
  return <div className="gallery">
    <div className={`detail-art ${artVariants[selected % artVariants.length]}`} role="img" aria-label={current.altText}>
      <div className="device" aria-hidden="true"><span className="device-stripe" /></div>
      <span className="art-note">Illustrative imagery · {selected + 1} of {photos.length}</span>
    </div>
    {photos.length > 1 ? <div className="gallery-thumbnails" role="group" aria-label={`${title} image gallery`}>
      {photos.map((photo, index) => <button key={photo.id} className={`gallery-thumbnail ${index === selected ? "is-selected" : ""}`} type="button" aria-label={`Show image ${index + 1}: ${photo.altText}`} aria-pressed={index === selected} onClick={() => setSelected(index)}><span className={`thumbnail-art ${artVariants[index % artVariants.length]}`} aria-hidden="true" /></button>)}
    </div> : null}
  </div>;
}
