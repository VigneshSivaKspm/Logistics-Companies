import { FileText, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import { BRAND_CONFIG } from '../config/brand';
import { DOCUMENTATION_CATEGORIES, DOCUMENTATION_FACTORS } from '../data/documentation';

export default function ShipmentDocumentation() {
  return (
    <section id="documentation" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Shipment Documentation Awareness"
              title="Organised Information Supports Organised Movement."
              description="Commercial freight coordination relies on accurate consignment paperwork and clear goods descriptions prepared prior to dispatch."
            />
            <DemoNotice text={BRAND_CONFIG.privacyNotice} variant="lime" />
          </div>

          {/* Original Illustrative Document Schematic (Non-government conceptual SVG) */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-2xl bg-[#08152F] border border-[#10245C] p-6 text-white"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-mono-tech uppercase text-[#D2F34A]">
                Conceptual Consignment Folder
              </span>
              <span className="px-2 py-0.5 rounded bg-[#10245C] text-[10px] font-mono-tech text-[#BAC7DF]">
                ILLUSTRATION ONLY
              </span>
            </div>

            <div
              role="img"
              aria-label="Conceptual illustration of structured shipment paperwork categories including reference summary, packing list and handover record"
            >
              <svg viewBox="0 0 380 210" className="w-full h-auto" fill="none">
                <rect x="8" y="14" width="220" height="180" rx="10" fill="#10245C" stroke="#4069E8" strokeWidth="1.5" />
                <rect x="24" y="34" width="90" height="10" rx="3" fill="#D2F34A" />
                <rect x="24" y="56" width="180" height="8" rx="2" fill="rgba(186,199,223,0.35)" />
                <rect x="24" y="74" width="150" height="8" rx="2" fill="rgba(186,199,223,0.25)" />
                <rect x="24" y="96" width="188" height="44" rx="6" fill="#08152F" stroke="#4069E8" strokeOpacity="0.4" />
                <text x="36" y="116" fill="#D2F34A" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  CONSIGNMENT SUMMARY
                </text>
                <text x="36" y="131" fill="#BAC7DF" fontSize="9.5" fontFamily="Public Sans, sans-serif">
                  Reference · Packing List · Invoice Info
                </text>
                <rect x="24" y="154" width="120" height="22" rx="4" fill="#173D9E" />
                <text x="36" y="169" fill="#FFFFFF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  FICTIONAL TEMPLATE
                </text>

                {/* Overlapping secondary sheet */}
                <rect x="195" y="42" width="175" height="142" rx="10" fill="#FFFFFF" stroke="#D8E0EB" strokeWidth="1.5" />
                <rect x="212" y="60" width="76" height="8" rx="2" fill="#173D9E" />
                <rect x="212" y="78" width="138" height="6" rx="2" fill="#E9EDF3" />
                <rect x="212" y="92" width="122" height="6" rx="2" fill="#E9EDF3" />
                <rect x="212" y="112" width="138" height="52" rx="6" fill="#F5F7FA" stroke="#D8E0EB" />
                <text x="224" y="134" fill="#08152F" fontSize="9.5" fontWeight="700" fontFamily="Archivo, sans-serif">
                  HANDOVER CHECKLIST
                </text>
                <text x="224" y="150" fill="#566478" fontSize="8.5" fontFamily="Public Sans, sans-serif">
                  Carton Count &amp; Goods Notes
                </text>
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-[#4069E8]/25 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#BAC7DF]">
                Actual documentation depends on: {DOCUMENTATION_FACTORS.join(', ')}.
              </p>
            </div>
          </div>
        </div>

        {/* 9 Illustrative Documentation Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DOCUMENTATION_CATEGORIES.map((doc, idx) => (
            <div
              key={doc.code}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 3) * 50, 150)}
              className="rounded-xl bg-[#F5F7FA] border border-[#D8E0EB] p-5 hover:border-[#173D9E] hover:bg-white transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono-tech text-xs font-bold text-[#173D9E]">
                  {doc.code}
                </span>
                <FileText className="w-4 h-4 text-[#173D9E]" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-base text-[#08152F] capitalize">
                {doc.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#566478] leading-relaxed">
                {doc.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[#E8EEFF] border border-[#D8E0EB] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#173D9E] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-sm text-[#08152F]">
                Regulatory &amp; Compliance Context
              </p>
              <p className="text-xs sm:text-sm text-[#10245C] mt-0.5">
                Requirements depend on cargo type, transportation arrangement, route, business
                circumstances, applicable regulations and service provider requirements. No upload
                controls or government forms are simulated.
              </p>
            </div>
          </div>
          <Button href="#process" variant="primary" icon="arrow" className="shrink-0">
            Explore Shipment Preparation
          </Button>
        </div>
      </div>
    </section>
  );
}
