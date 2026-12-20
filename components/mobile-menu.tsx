"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, sectionHref, site, whatsappMessages, whatsappUrl } from "@/lib/site";

export default function MobileMenu({ homeBase = true }: { homeBase?: boolean }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = panelRef.current?.querySelector<HTMLElement>("a");
    firstLink?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {open && (
        <nav ref={panelRef} id="mobile-nav" className="mobile-panel" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={sectionHref(item.href, homeBase)} onClick={close}>
              <span>{item.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
          <Link className="mobile-panel-cta" href={sectionHref("#contact", homeBase)} onClick={close}>
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <a
            className="mobile-panel-whatsapp"
            href={whatsappUrl(whatsappMessages.consultation)}
            onClick={close}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>WhatsApp {site.whatsapp.display}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      )}
    </>
  );
}
