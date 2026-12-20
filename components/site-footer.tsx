import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navItems, pillars, sectionHref, site, socialLinks, whatsappMessages, whatsappUrl } from "@/lib/site";

export default function SiteFooter({ homeBase = true }: { homeBase?: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer section-shell">
      <div className="footer-top">
        <div className="footer-brand-col">
          <Link className="brand" href={homeBase ? "#home" : "/"} aria-label="OneShift Agency — home">
            <Image
              className="brand-logo"
              src="/brand/web/oneshift-agency-logo-light.png"
              alt=""
              width={481}
              height={138}
              loading="lazy"
            />
          </Link>
          <p className="footer-tagline">
            Find the problem.
            <br />
            Build the solution.
          </p>
          <p className="footer-small">{site.description}</p>
          {socialLinks.length > 0 && (
            <ul className="footer-socials">
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="footer-nav-col">
          <p className="footer-label">Company</p>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={sectionHref(item.href, homeBase)}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href={sectionHref("#faq", homeBase)}>FAQ</Link>
            </li>
          </ul>
        </div>

        <div className="footer-nav-col">
          <p className="footer-label">Services</p>
          <ul>
            {pillars.map((pillar) => (
              <li key={pillar.id}>
                <Link href={sectionHref("#solutions", homeBase)}>{pillar.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-nav-col">
          <p className="footer-label">Contact</p>
          <ul>
            <li>
              <a
                className="footer-wa"
                href={whatsappUrl(whatsappMessages.consultation)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="footer-wa-label">WhatsApp</span>
                <span className="footer-wa-number">{site.whatsapp.display}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            <li>
              <Link href={sectionHref("#contact", homeBase)}>Enquiry form</Link>
            </li>
            <li>
              <span className="footer-muted">{site.location.display}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <div className="footer-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link className="back-top" href={homeBase ? "#home" : "/"}>
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
