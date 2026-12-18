import SectionHeading from '../components/SectionHeading';
import ServiceExplorer from '../components/ServiceExplorer';
import { SERVICES_DATA } from '../data/services';

export default function LogisticsServices({ onSelectService }) {
  return (
    <section id="services" className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]">
      <div className="container-logistics">
        <div className="mb-10 lg:mb-12">
          <SectionHeading
            eyebrow="Service Portfolio"
            title="One Connected Network. Many Logistics Solutions."
            description="Explore a comprehensive demonstration portfolio of transportation, freight, warehousing and distribution solutions designed around different business requirements."
          />
        </div>

        <div data-aos="fade-up">
          <ServiceExplorer
            services={SERVICES_DATA}
            onSelectForEnquiry={onSelectService}
          />
        </div>
      </div>
    </section>
  );
}
