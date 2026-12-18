import FreightComparison from '../components/FreightComparison';
import SectionHeading from '../components/SectionHeading';
import { FREIGHT_COMPARISON } from '../data/freightComparison';

export default function FreightComparisonSection() {
  return (
    <section
      id="freight-comparison"
      className="section-spacing bg-[#E9EDF3] border-b border-[#D8E0EB]"
    >
      <div className="container-logistics">
        <div className="mb-10 lg:mb-12">
          <SectionHeading
            eyebrow="FTL vs PTL Comparison"
            title="Different Loads. Different Transportation Approaches."
            description="Understand the structural differences between dedicated full truckload and consolidated part truckload freight models before planning cargo movement."
          />
        </div>

        <div data-aos="fade-up">
          <FreightComparison data={FREIGHT_COMPARISON} />
        </div>
      </div>
    </section>
  );
}
