import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function NotFoundPage({
  title = "Page not found.",
  copy = "The page you are looking for may have moved or no longer exists.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader homeBase={false} />
      <main id="main-content" className="not-found section-shell section-dark">
        <div className="not-found-inner">
          <p className="section-kicker">404</p>
          <h1 className="section-title">{title}</h1>
          <p className="section-lead">{copy}</p>
          <div className="not-found-actions">
            <Link className="button button-primary" href="/projects">
              View all projects <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/">
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter homeBase={false} />
    </div>
  );
}
