import { useState } from 'react';
import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import Button from '../components/Button';
import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import { BRAND_CONFIG } from '../config/brand';

const CITIES = [
  'Chennai',
  'Coimbatore',
  'Salem',
  'Erode',
  'Tiruppur',
  'Madurai',
  'Hosur',
  'Bengaluru',
  'Hyderabad',
  'Kochi',
  'Mumbai',
  'Pune',
  'Delhi',
];

const SERVICE_OPTIONS = [
  'Road Freight',
  'Full Truckload',
  'Part Truckload',
  'Warehousing',
  'Distribution',
  'Last-Mile Delivery',
  'Industrial Logistics',
  'E-Commerce Logistics',
  'Temperature-Controlled Logistics',
  'Freight Coordination',
  'Reverse Logistics',
  'Integrated Supply Chain Solutions',
];

const CARGO_OPTIONS = [
  'General Commercial Goods',
  'Packaged Products',
  'Textiles and Garments',
  'Industrial Components',
  'Machinery',
  'Consumer Products',
  'Electronics',
  'Agricultural Products',
  'Temperature-Sensitive Goods',
  'Other Cargo Information',
];

const VEHICLE_OPTIONS = [
  'Mini Goods Carrier (6–8 ft)',
  'Pickup Goods Vehicle (8–10 ft)',
  'Light Commercial Truck (10–12 ft)',
  'Medium Commercial Truck (14–17 ft)',
  '19-Foot Truck',
  '22-Foot Truck',
  '24-Foot Truck',
  '32-Foot Container Truck',
  'Open Body Heavy Truck',
  'Flatbed Trailer',
  'Refrigerated Vehicle',
  'Closed Body Delivery Van',
];

const WEIGHT_CATEGORIES = [
  'Light Commercial Batch (Illustrative)',
  'Medium Palletised Load (Illustrative)',
  'Full-Body Commercial Volume (Illustrative)',
  'Project / Dimension Assessment Required',
];

export default function Contact({ preselectedService }) {
  const [originCity, setOriginCity] = useState('Coimbatore');
  const [destinationCity, setDestinationCity] = useState('Chennai');
  const [selectedService, setSelectedService] = useState(
    preselectedService || SERVICE_OPTIONS[0]
  );
  const [cargoCategory, setCargoCategory] = useState(CARGO_OPTIONS[0]);
  const [vehicleCategory, setVehicleCategory] = useState(VEHICLE_OPTIONS[7]);
  const [weightCategory, setWeightCategory] = useState(WEIGHT_CATEGORIES[1]);
  const [previewGenerated, setPreviewGenerated] = useState(false);

  const activeServiceValue =
    preselectedService && SERVICE_OPTIONS.includes(preselectedService)
      ? preselectedService
      : selectedService;

  const handlePreview = (e) => {
    e.preventDefault();
    setPreviewGenerated(true);
  };

  return (
    <section id="contact" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Freight Requirement Preview"
            title="Let's Move Your Next Business Possibility Forward."
            description="Inspect how a B2B freight requirement summary can be structured using non-personal conceptual selections."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice text={BRAND_CONFIG.enquiryNotice} variant="lime" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Business Information & Conceptual Location Placeholder */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-2xl bg-[#08152F] text-white p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-2 pb-5 border-b border-[#4069E8]/25">
              <BrandLogo variant="dark" size="desktop" showDescriptor={true} />
              <p className="text-sm font-display font-semibold text-[#D2F34A] pt-2">
                {BRAND_CONFIG.tagline}
              </p>
            </div>

            <div className="space-y-3.5 text-sm text-[#BAC7DF]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D2F34A] shrink-0 mt-1" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.address}</span>
              </p>
              <p className="flex items-center gap-3 font-mono-tech">
                <Phone className="w-4 h-4 text-[#D2F34A] shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.phone}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D2F34A] shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </p>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D2F34A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>{BRAND_CONFIG.contact.hours}</p>
                  <p className="text-xs text-[#BAC7DF]/75 mt-0.5">
                    {BRAND_CONFIG.contact.sundayHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Original Location Illustration Placeholder (No Maps API or real address) */}
            <div
              className="rounded-xl bg-[#10245C] border border-[#4069E8]/35 p-4"
              role="img"
              aria-label="Conceptual location schematic placeholder for Tamil Nadu demonstration hub"
            >
              <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#D2F34A] mb-2">
                <span>LOCATION PLACEHOLDER</span>
                <span>NO LIVE MAP API</span>
              </div>
              <svg viewBox="0 0 320 115" className="w-full h-auto" fill="none">
                <rect width="320" height="115" rx="8" fill="#08152F" />
                <path d="M 20 85 L 110 55 L 210 68 L 295 30" stroke="#4069E8" strokeWidth="2" strokeDasharray="5 4" />
                <circle cx="110" cy="55" r="7" fill="#D2F34A" />
                <circle cx="210" cy="68" r="4" fill="#4069E8" />
                <text x="125" y="50" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Archivo, sans-serif">
                  Logistics Business Centre
                </text>
                <text x="125" y="65" fill="#BAC7DF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  Tamil Nadu, India (Placeholder)
                </text>
              </svg>
            </div>
          </div>

          {/* Right Demonstration Freight Enquiry Interface */}
          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="lg:col-span-7 rounded-2xl bg-[#F5F7FA] border border-[#D8E0EB] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D8E0EB]">
              <div>
                <span className="text-tech-meta uppercase text-[#173D9E]">
                  Presentation Interface
                </span>
                <h3 className="text-supporting-heading text-[#08152F]">
                  Demonstration Freight Enquiry
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-[#E8EEFF] text-[#173D9E] font-mono-tech text-xs font-semibold">
                Non-Submitting Demo
              </span>
            </div>

            <form onSubmit={handlePreview} className="mt-6 space-y-5">
              {/* Disabled Personal Info Placeholders (Zero personal data collection) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="demo-full-name" className="block text-xs font-semibold text-[#566478] mb-1.5">
                    Full Name (Read-only Demo Placeholder)
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    value="Demonstration Contact Placeholder"
                    readOnly
                    disabled
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#E9EDF3] border border-[#D8E0EB] text-sm text-[#566478] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="demo-company-name" className="block text-xs font-semibold text-[#566478] mb-1.5">
                    Company Name (Read-only Demo Placeholder)
                  </label>
                  <input
                    id="demo-company-name"
                    type="text"
                    value="Example Commercial Business"
                    readOnly
                    disabled
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#E9EDF3] border border-[#D8E0EB] text-sm text-[#566478] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="demo-mobile" className="block text-xs font-semibold text-[#566478] mb-1.5">
                    Mobile Number (Disabled for Privacy)
                  </label>
                  <input
                    id="demo-mobile"
                    type="text"
                    value="+91 XXXXX XXXXX"
                    readOnly
                    disabled
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#E9EDF3] border border-[#D8E0EB] text-sm font-mono-tech text-[#566478] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="demo-email" className="block text-xs font-semibold text-[#566478] mb-1.5">
                    Business Email (Disabled for Privacy)
                  </label>
                  <input
                    id="demo-email"
                    type="text"
                    value="freight@example.com"
                    readOnly
                    disabled
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#E9EDF3] border border-[#D8E0EB] text-sm text-[#566478] cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Permitted Non-Personal Presentation Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#D8E0EB]">
                <div>
                  <label htmlFor="demo-origin-city" className="block text-xs font-semibold text-[#08152F] mb-1.5">
                    Origin City (Example Option)
                  </label>
                  <select
                    id="demo-origin-city"
                    value={originCity}
                    onChange={(e) => setOriginCity(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#D8E0EB] text-sm text-[#08152F] focus:border-[#173D9E] focus:outline-none"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-dest-city" className="block text-xs font-semibold text-[#08152F] mb-1.5">
                    Destination City (Example Option)
                  </label>
                  <select
                    id="demo-dest-city"
                    value={destinationCity}
                    onChange={(e) => setDestinationCity(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#D8E0EB] text-sm text-[#08152F] focus:border-[#173D9E] focus:outline-none"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-service" className="block text-xs font-semibold text-[#08152F] mb-1.5">
                    Required Logistics Service
                  </label>
                  <select
                    id="demo-service"
                    value={activeServiceValue}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#D8E0EB] text-sm text-[#08152F] focus:border-[#173D9E] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-cargo" className="block text-xs font-semibold text-[#08152F] mb-1.5">
                    Cargo Category
                  </label>
                  <select
                    id="demo-cargo"
                    value={cargoCategory}
                    onChange={(e) => setCargoCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#D8E0EB] text-sm text-[#08152F] focus:border-[#173D9E] focus:outline-none"
                  >
                    {CARGO_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-vehicle" className="block text-xs font-semibold text-[#08152F] mb-1.5">
                    Preferred Vehicle Category
                  </label>
                  <select
                    id="demo-vehicle"
                    value={vehicleCategory}
                    onChange={(e) => setVehicleCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#D8E0EB] text-sm text-[#08152F] focus:border-[#173D9E] focus:outline-none"
                  >
                    {VEHICLE_OPTIONS.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-weight" className="block text-xs font-semibold text-[#08152F] mb-1.5">
                    Illustrative Shipment Weight Category
                  </label>
                  <select
                    id="demo-weight"
                    value={weightCategory}
                    onChange={(e) => setWeightCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#D8E0EB] text-sm text-[#08152F] focus:border-[#173D9E] focus:outline-none"
                  >
                    {WEIGHT_CATEGORIES.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="demo-notes" className="block text-xs font-semibold text-[#566478] mb-1.5">
                  Additional Requirements (Read-only Demo Placeholder)
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  readOnly
                  disabled
                  value="Demonstration placeholder — do not enter confidential shipment details, personal contacts or addresses."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#E9EDF3] border border-[#D8E0EB] text-xs sm:text-sm text-[#566478] cursor-not-allowed"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs text-[#566478]">
                  Cities shown are example options, not confirmed coverage.
                </span>
                <Button type="submit" variant="primary" icon="arrow">
                  Explore Freight Requirements
                </Button>
              </div>
            </form>

            {previewGenerated && (
              <div
                role="status"
                className="mt-6 rounded-xl bg-white border border-[#173D9E] p-5 space-y-2 animate-panel-enter"
              >
                <div className="flex items-center gap-2 text-xs font-mono-tech uppercase text-[#173D9E]">
                  <Info className="w-4 h-4" aria-hidden="true" />
                  <span>Local Presentation Summary (Not Submitted or Saved)</span>
                </div>
                <p className="text-sm text-[#202A38]">
                  Example corridor <strong>{originCity}</strong> →{' '}
                  <strong>{destinationCity}</strong> · Service:{' '}
                  <strong>{activeServiceValue}</strong> · Cargo:{' '}
                  <strong>{cargoCategory}</strong> · Vehicle:{' '}
                  <strong>{vehicleCategory}</strong> ({weightCategory}).
                </p>
                <p className="text-xs text-[#566478]">
                  No freight quotation, booking or data transmission occurred.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
