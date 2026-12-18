import { Building2, PackageCheck, Route, ScanBarcode, Waypoints } from 'lucide-react';
import { CAPABILITY_INDICATORS } from '../data/capabilities';

const ICON_MAP = {
  Route,
  PackageCheck,
  Waypoints,
  ScanBarcode,
  Building2,
};

export default function CapabilityStrip() {
  return (
    <section
      aria-label="Core Logistics Principles"
      className="bg-white border-b border-[#D8E0EB]"
    >
      <div className="container-logistics py-8 lg:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-[#D8E0EB]">
          {CAPABILITY_INDICATORS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Route;
            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 40}
                className="lg:px-6 first:lg:pl-0 last:lg:pr-0 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-md bg-[#E8EEFF] text-[#173D9E] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#08152F]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#566478] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
