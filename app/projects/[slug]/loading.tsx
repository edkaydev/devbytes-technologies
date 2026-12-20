import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function ProjectLoading() {
  return (
    <div className="site">
      <SiteHeader homeBase={false} />
      <main
        id="main-content"
        className="page-loading section-shell section-dark"
        aria-busy="true"
        aria-label="Loading project"
      >
        <div className="page-loading-inner">
          <div className="loading-line loading-line-kicker" />
          <div className="loading-line loading-line-title" />
          <div className="loading-line loading-line-text" />
          <div className="loading-line loading-line-text loading-line-short" />
          <div className="loading-hero" />
        </div>
      </main>
      <SiteFooter homeBase={false} />
    </div>
  );
}
