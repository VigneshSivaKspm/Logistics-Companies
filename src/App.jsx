import { useEffect, useState } from 'react';
import AOS from 'aos';
import { ArrowUp } from 'lucide-react';
import Footer from './components/Footer';
import Header from './components/Header';
import UtilityBar from './components/UtilityBar';
import About from './sections/About';
import CapabilityStrip from './sections/CapabilityStrip';
import CaseStudies from './sections/CaseStudies';
import Contact from './sections/Contact';
import ConversionBanner from './sections/ConversionBanner';
import Distribution from './sections/Distribution';
import EngagementModels from './sections/EngagementModels';
import FAQ from './sections/FAQ';
import FleetShowcase from './sections/FleetShowcase';
import FreightComparisonSection from './sections/FreightComparisonSection';
import Gallery from './sections/Gallery';
import Hero from './sections/Hero';
import IndustrySolutions from './sections/IndustrySolutions';
import Insights from './sections/Insights';
import LogisticsNetwork from './sections/LogisticsNetwork';
import LogisticsProcess from './sections/LogisticsProcess';
import LogisticsServices from './sections/LogisticsServices';
import LogisticsTechnology from './sections/LogisticsTechnology';
import ShipmentDocumentation from './sections/ShipmentDocumentation';
import ShipmentTracking from './sections/ShipmentTracking';
import SpecialisedTransportation from './sections/SpecialisedTransportation';
import Statistics from './sections/Statistics';
import SupplyChainJourney from './sections/SupplyChainJourney';
import Team from './sections/Team';
import Testimonials from './sections/Testimonials';
import Warehousing from './sections/Warehousing';
import WhyChooseUs from './sections/WhyChooseUs';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedService, setPreselectedService] = useState('');
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    AOS.init({
      duration: prefersReducedMotion ? 0 : 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
      disable: prefersReducedMotion,
    });
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'fleet', 'network', 'warehousing', 'about'];
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 600);
      const scrollPosition = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#202A38]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <UtilityBar />
      <Header activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero />
        <ShipmentTracking />
        <CapabilityStrip />
        <LogisticsServices onSelectService={setPreselectedService} />
        <FleetShowcase />
        <FreightComparisonSection />
        <LogisticsNetwork />
        <SupplyChainJourney />
        <Warehousing />
        <Distribution />
        <IndustrySolutions />
        <SpecialisedTransportation />
        <ShipmentDocumentation />
        <LogisticsProcess />
        <LogisticsTechnology />
        <EngagementModels />
        <About />
        <Statistics />
        <CaseStudies />
        <WhyChooseUs />
        <Team />
        <Gallery />
        <Insights />
        <Testimonials />
        <FAQ />
        <ConversionBanner />
        <Contact preselectedService={preselectedService} />
      </main>

      <Footer />

      {showTopButton && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#08152F] border border-[#D2F34A]/50 text-[#D2F34A] shadow-lg hover:bg-[#173D9E] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D2F34A]"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
