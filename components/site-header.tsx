"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Auctions" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/sell", label: "Sell equipment" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) closeMenu(true);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Auction House home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>Auction House</span>
        </Link>
        <nav id="primary-navigation" className={open ? "site-nav open" : "site-nav"} aria-label="Primary navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => closeMenu(true)}>{link.label}</Link>)}
        </nav>
        <div className="header-actions">
          <Button variant="quiet" className="sign-in">Sign in</Button>
          <button ref={menuButtonRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen((value) => !value)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
