import Button from '../components/Button';
import OperationsPreview from '../components/OperationsPreview';
import SectionHeading from '../components/SectionHeading';
import {
  OPERATIONS_MODULES,
  SHIPMENT_SUMMARY_TABLE,
  SHIPMENT_SUMMARY_TOTAL,
} from '../data/operationsMetrics';

export default function LogisticsTechnology() {
  return (
    <section
      id="technology"
      className="section-spacing bg-[#10245C] text-white relative overflow-hidden bg-route-grid-dark"
    >
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Operational Visibility Concept"
            title="Connected Information. Clearer Logistics Experiences."
            description="Preview how structured shipment, fleet, warehouse, distribution and delivery summaries can be organised within a unified presentation interface."
            theme="dark"
          />
          <Button href="#tracking" variant="primary" icon="arrow" className="shrink-0">
            Explore Logistics Visibility
          </Button>
        </div>

        <div data-aos="fade-up">
          <OperationsPreview
            modules={OPERATIONS_MODULES}
            summaryRows={SHIPMENT_SUMMARY_TABLE}
            totalCount={SHIPMENT_SUMMARY_TOTAL}
          />
        </div>
      </div>
    </section>
  );
}
