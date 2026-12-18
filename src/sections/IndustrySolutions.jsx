import { useState } from 'react';
import IndustrySelector from '../components/IndustrySelector';
import SectionHeading from '../components/SectionHeading';
import { INDUSTRIES_DATA } from '../data/industries';

export default function IndustrySolutions({ onSelectIndustry }) {
  const [selectedIndustryId, setSelectedIndustryId] = useState(INDUSTRIES_DATA[0].id);

  return (
    <section id="industries" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-10">
        <SectionHeading
          eyebrow="Industry-Specific Solutions"
          title="Different Industries. Different Logistics Requirements."
          description="Select an industry sector to inspect illustrative cargo characteristics, relevant service alignments and specialised handling awareness."
        />

        <div data-aos="fade-up">
          <IndustrySelector
            industries={INDUSTRIES_DATA}
            selectedId={selectedIndustryId}
            onSelect={setSelectedIndustryId}
            onSelectForEnquiry={onSelectIndustry}
          />
        </div>
      </div>
    </section>
  );
}
