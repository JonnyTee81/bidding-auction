export type AuctionDetailContent = {
  specifications: Array<[string, string]>;
  history: Array<{ bidder: string; amountCents: number; time: string }>;
};

const details: Record<string, AuctionDetailContent> = {
  "thinkstation-p620": { specifications: [["Processor", "AMD Threadripper Pro 3955WX"], ["Memory", "64 GB ECC DDR4"], ["Storage", "1 TB NVMe SSD"], ["Graphics", "NVIDIA RTX A4000"]], history: [{ bidder: "northstar••", amountCents: 124000, time: "Nov 29, 2026 · 4:18 PM" }, { bidder: "oakline••", amountCents: 121500, time: "Nov 29, 2026 · 3:51 PM" }, { bidder: "civiclab••", amountCents: 119000, time: "Nov 29, 2026 · 1:07 PM" }] },
  "precision-5680": { specifications: [["Processor", "Intel Core i9-13900H"], ["Memory", "32 GB DDR5"], ["Storage", "1 TB NVMe SSD"], ["Display", "16 in · 3840 × 2400"]], history: [{ bidder: "riverbend••", amountCents: 84000, time: "Nov 29, 2026 · 2:42 PM" }, { bidder: "mosaic••", amountCents: 79000, time: "Nov 29, 2026 · 11:28 AM" }] },
  "rtx-a6000": { specifications: [["Memory", "48 GB GDDR6 ECC"], ["Interface", "PCIe 4.0 x16"], ["Outputs", "4 × DisplayPort 1.4"], ["Power", "300 W · dual-slot"]], history: [{ bidder: "northstar••", amountCents: 168000, time: "Nov 29, 2026 · 5:03 PM" }, { bidder: "redwood••", amountCents: 158000, time: "Nov 29, 2026 · 10:16 AM" }] },
  "poweredge-r740": { specifications: [["Processor", "2 × Intel Xeon Silver 4114"], ["Memory", "128 GB ECC DDR4"], ["Storage", "No drives included"], ["Included", "Sliding rails"]], history: [{ bidder: "highplains••", amountCents: 112000, time: "Nov 16, 2026 · 5:39 PM" }, { bidder: "relayworks••", amountCents: 107000, time: "Nov 16, 2026 · 1:12 PM" }] },
};

export function getAuctionDetailContent(slug: string) { return details[slug] ?? { specifications: [], history: [] }; }
