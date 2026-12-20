import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Hero from "@/components/hero";
import ProblemSection from "@/components/problem-section";
import SolutionsSection from "@/components/solutions-section";
import ConnectedSection from "@/components/connected-section";
import IndustriesSection from "@/components/industries-section";
import ConceptsSection from "@/components/concepts-section";
import ApproachSection from "@/components/approach-section";
import AboutSection from "@/components/about-section";
import ShiftBand from "@/components/shift-band";
import FaqSection from "@/components/faq-section";
import ContactSection from "@/components/contact-section";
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
        <SolutionsSection />
        <ConnectedSection />
        <IndustriesSection />
        <ConceptsSection />
        <ApproachSection />
        <AboutSection />
        <ShiftBand />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <StructuredData />
    </div>
  );
}
