import { useState } from 'react';
import {
  ArrowRight,
  Boxes,
  ClipboardCheck,
  Layers,
  ScanBarcode,
  ShoppingCart,
  Snowflake,
  Warehouse,
} from 'lucide-react';
import Button from '../components/Button';
import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import WarehouseIllustration from '../components/WarehouseIllustration';
import {
  WAREHOUSE_CAPABILITIES,
  WAREHOUSE_INFRASTRUCTURE_SPECS,
  WAREHOUSE_ZONES,
} from '../data/warehouseCapabilities';

const ICON_MAP = {
  Boxes,
  Layers,
  Warehouse,
  ShoppingCart,
  ScanBarcode,
  ArrowRight,
  Snowflake,
  ClipboardCheck,
};

export default function Warehousing() {
  const [activeZoneId, setActiveZoneId] = useState(WAREHOUSE_ZONES[0].id);

  return (
    <section id="warehousing" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Warehousing & Storage"
            title="More Than Storage. A Smarter Distribution Foundation."
            description="Warehousing can support businesses by organising goods storage, inventory movement and dispatch preparation around operational requirements. LEO Logistics demonstrates a professional warehouse and distribution experience through structured service information."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice
              text="All warehouse dimensions, bay counts, zones and facility specifications below are fictional demonstration examples."
              variant="light"
            />
          </div>
        </div>

        {/* Large Warehouse Panorama + Infrastructure Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div
            data-aos="fade-up"
            className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3] relative min-h-[280px]"
          >
            <img
              src="/images/warehouse-panorama.jpg"
              alt="Modern high-bay storage warehouse featuring organised commercial pallet racking"
              width={1280}
              height={720}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-lg bg-[#08152F]/90 backdrop-blur-xs border border-[#4069E8]/35 px-4 py-2.5 text-xs text-white">
              <span className="font-mono-tech text-[#D2F34A] block">
                ILLUSTRATIVE FACILITY PHOTOGRAPHY
              </span>
              <span>Stock industrial warehouse scene — not an owned LEO Logistics facility.</span>
            </div>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="lg:col-span-4 rounded-2xl bg-[#F5F7FA] border border-[#D8E0EB] p-6 flex flex-col justify-between"
          >
            <div>
              <span className="text-tech-meta uppercase text-[#173D9E]">
                Fictional Facility Profile
              </span>
              <h3 className="text-supporting-heading text-[#08152F] mt-1 mb-5">
                Illustrative Warehouse Infrastructure
              </h3>

              <dl className="divide-y divide-[#D8E0EB]">
                {WAREHOUSE_INFRASTRUCTURE_SPECS.map((spec) => (
                  <div key={spec.label} className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-xs text-[#566478]">{spec.label}</dt>
                    <dd className="text-right font-mono-tech font-bold text-sm text-[#08152F]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D8E0EB]">
              <Button href="#contact" variant="primary" icon="arrow" className="w-full justify-center">
                Explore Warehouse Solutions
              </Button>
            </div>
          </div>
        </div>

        {/* 8 Warehouse Solution Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WAREHOUSE_CAPABILITIES.map((cap, idx) => {
            const Icon = ICON_MAP[cap.icon] || Warehouse;
            return (
              <div
                key={cap.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 50, 150)}
                className="rounded-xl bg-[#F5F7FA] border border-[#D8E0EB] p-5 hover:border-[#173D9E] hover:bg-white transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#E8EEFF] text-[#173D9E] flex items-center justify-center">
                    <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#566478]">
                    {cap.zoneFocus}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[#08152F]">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#566478] leading-relaxed">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Conceptual Warehouse Floorplan */}
        <div data-aos="fade-up">
          <WarehouseIllustration
            zones={WAREHOUSE_ZONES}
            activeZoneId={activeZoneId}
            onSelectZone={setActiveZoneId}
          />
        </div>
      </div>
    </section>
  );
}
