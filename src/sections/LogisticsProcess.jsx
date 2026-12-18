import LogisticsTimeline from '../components/LogisticsTimeline';
import SectionHeading from '../components/SectionHeading';
import { LOGISTICS_PROCESS_STAGES } from '../data/logisticsProcess';

export default function LogisticsProcess() {
  return (
    <section
      id="process"
      className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB] bg-route-grid-light"
    >
      <div className="container-logistics space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Operational Process"
            title="A Structured Approach to Every Shipment."
            description="Walk through an illustrative eight-stage operational sequence showing how commercial freight moves from requirement review to completion records."
          />
          <p className="text-xs sm:text-sm text-[#566478] max-w-sm">
            Illustrative operational stages — transit times and specific handling protocols depend
            on agreed service scopes and route conditions.
          </p>
        </div>

        <LogisticsTimeline stages={LOGISTICS_PROCESS_STAGES} />
      </div>
    </section>
  );
}
