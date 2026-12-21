import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Hero from "@/components/hero";
import ProblemSection from "@/components/problem-section";
import SolutionsOverview from "@/components/solutions-overview";
import SelectedProjects from "@/components/selected-projects";
import ShiftBand from "@/components/shift-band";
import StructuredData from "@/components/structured-data";

export default function Home() {
  return (
    <div id="home" className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <ProblemSection />
        <SolutionsOverview />
        <SelectedProjects />
        <ShiftBand contactHref="/contact" />
      </main>
      <SiteFooter />
      <StructuredData />
    </div>
  );
}
