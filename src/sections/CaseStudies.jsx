import { useState } from 'react';
import CaseStudyCard from '../components/CaseStudyCard';
import CaseStudyDetails from '../components/CaseStudyDetails';
import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import { CASE_STUDIES } from '../data/caseStudies';

export default function CaseStudies() {
  const [selectedStudy, setSelectedStudy] = useState(null);

  return (
    <section
      id="case-studies"
      className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]"
    >
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Illustrative Case Studies"
            title="Different Transportation Challenges. Connected Solutions."
            description="Review six fictional logistics scenarios demonstrating how vehicle selection, warehousing and regional coordination address varied industry requirements."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice
              text="Fictional logistics case studies — not completed customer shipments or verified operational results."
              variant="light"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study, idx) => (
            <div
              key={study.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 3) * 60, 150)}
              className="flex"
            >
              <CaseStudyCard study={study} onOpen={setSelectedStudy} />
            </div>
          ))}
        </div>
      </div>

      <CaseStudyDetails
        study={selectedStudy}
        isOpen={Boolean(selectedStudy)}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
}
