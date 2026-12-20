import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import MobileMenu from "@/components/mobile-menu";
import { navItems, sectionHref } from "@/lib/site";

export default function SiteHeader({ homeBase = true }: { homeBase?: boolean }) {
  return (
    <header className="nav-wrap">
      <Link className="brand" href={homeBase ? "#home" : "/"} aria-label="OneShift Agency — home">
        <Image
          className="brand-logo"
          src="/brand/web/oneshift-agency-logo-light.png"
          alt=""
          width={481}
          height={138}
          priority
        />
      </Link>

      <nav className="desktop-nav" aria-label="Primary">
        {navItems.map((item) => (
          <Link key={item.href} href={sectionHref(item.href, homeBase)}>
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className="nav-cta" href={sectionHref("#contact", homeBase)}>
        Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
      </Link>

      <MobileMenu homeBase={homeBase} />
    </header>
  );
}
