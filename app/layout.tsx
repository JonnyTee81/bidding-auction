import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Auction House — Used computing equipment", description: "A trusted marketplace for surplus computing equipment." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
