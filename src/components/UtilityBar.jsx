import { Clock, MapPin, Phone, ScanBarcode } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function UtilityBar() {
  return (
    <div className="bg-[#08152F] text-[#BAC7DF] border-b border-[#4069E8]/25 text-xs">
      <div className="container-logistics flex items-center justify-between gap-4 py-2">
        {/* Left summary */}
        <p className="hidden lg:block font-medium text-white/90 tracking-wide truncate">
          {BRAND_CONFIG.utilitySummary}
        </p>
        <p className="lg:hidden font-medium text-white/90 truncate">
          Road Freight • Warehousing • Supply Chain Demo
        </p>

        {/* Right info & Shipment Preview anchor */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <span className="hidden xl:inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#D2F34A]" strokeWidth={1.8} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.locationShort}</span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 font-mono-tech">
            <Phone className="w-3.5 h-3.5 text-[#D2F34A]" strokeWidth={1.8} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.phone}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#D2F34A]" strokeWidth={1.8} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.hours}</span>
          </span>
          <a
            href="#tracking"
            className="inline-flex items-center gap-1.5 text-[#D2F34A] font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-[#D2F34A] rounded-xs py-0.5"
          >
            <ScanBarcode className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            <span>Shipment Preview</span>
          </a>
        </div>
      </div>
    </div>
  );
}
