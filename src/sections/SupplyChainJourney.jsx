import {
  CalendarDays,
  ClipboardCheck,
  FileText,
  Package,
  PackageCheck,
  Truck,
  Warehouse,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SupplyChainDiagram from '../components/SupplyChainDiagram';
import { SUPPLY_CHAIN_STAGES } from '../data/supplyChainStages';

const ICON_MAP = {
  ClipboardCheck,
  CalendarDays,
  Package,
  Truck,
  Warehouse,
  PackageCheck,
  FileText,
};

export default function SupplyChainJourney() {
  return (
    <section
      id="supply-chain"
      className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]"
    >
      <div className="container-logistics space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Integrated Supply Chain Journey"
            title="From the First Mile to the Final Destination."
            description="See how planning, collection, preparation, corridor transport, warehousing and final handover connect within a structured supply chain framework."
          />
          <p className="text-xs sm:text-sm text-[#566478] max-w-sm">
            Actual logistics workflows vary by cargo type, service arrangement and business
            requirements; not every shipment passes through all stages.
          </p>
        </div>

        {/* Connected Route SVG Visualisation */}
        <div
          data-aos="fade-up"
          className="rounded-2xl bg-[#08152F] border border-[#10245C] p-6 sm:p-8"
        >
          <SupplyChainDiagram />
        </div>

        {/* 7 Connected Stages (Horizontal grid on desktop, vertical timeline on mobile) */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          {SUPPLY_CHAIN_STAGES.map((stage, idx) => {
            const Icon = ICON_MAP[stage.icon] || Package;
            return (
              <li
                key={stage.step}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 40, 200)}
                className="relative rounded-xl bg-white border border-[#D8E0EB] p-5 flex flex-col justify-between hover:border-[#173D9E] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs font-bold text-[#173D9E] bg-[#E8EEFF] px-2 py-0.5 rounded">
                      STAGE {stage.step}
                    </span>
                    <Icon className="w-4 h-4 text-[#173D9E]" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#08152F] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#566478] leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
