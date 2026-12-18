import FAQAccordion from '../components/FAQAccordion';
import SectionHeading from '../components/SectionHeading';
import { FAQS_DATA } from '../data/faqs';

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]"
    >
      <div className="container-logistics">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Logistics Questions. Clear Operational Information."
              description="Answers explaining FTL and PTL arrangements, vehicle considerations, documentation factors and the scope of this frontend demonstration website."
            />
          </div>

          <div className="lg:col-span-8">
            <FAQAccordion items={FAQS_DATA} />
          </div>
        </div>
      </div>
    </section>
  );
}
