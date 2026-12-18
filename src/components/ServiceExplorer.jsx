import { useState } from 'react';
import {
  Boxes,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Container,
  Factory,
  Globe,
  Network,
  PackageCheck,
  ShoppingCart,
  Snowflake,
  Truck,
  Warehouse,
  Waypoints,
} from 'lucide-react';
import Button from './Button';
import SupplyChainDiagram from './SupplyChainDiagram';

const ICON_MAP = {
  Truck,
  Container,
  Boxes,
  Warehouse,
  Waypoints,
  PackageCheck,
  Factory,
  ShoppingCart,
  Snowflake,
  Globe,
  ClipboardCheck,
  Network,
};

export default function ServiceExplorer({ services, onSelectForEnquiry }) {
  const [selectedId, setSelectedId] = useState(services[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(services[0].id);

  const activeService = services.find((s) => s.id === selectedId) || services[0];
  const ActiveIcon = ICON_MAP[activeService.icon] || Truck;

  return (
    <div>
      {/* Desktop Master-Detail Explorer */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Vertical Service List */}
        <div
          role="tablist"
          aria-label="Logistics Service Categories"
          aria-orientation="vertical"
          className="lg:col-span-4 space-y-1.5"
        >
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon] || Truck;
            const isSelected = service.id === selectedId;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`service-panel-${service.id}`}
                id={`service-tab-${service.id}`}
                onClick={() => setSelectedId(service.id)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#173D9E] ${
                  isSelected
                    ? 'bg-[#08152F] border-[#08152F] text-white shadow-sm'
                    : 'bg-white border-[#D8E0EB] text-[#202A38] hover:border-[#173D9E] hover:bg-[#F5F7FA]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono-tech text-xs font-semibold shrink-0 ${
                      isSelected ? 'text-[#D2F34A]' : 'text-[#173D9E]'
                    }`}
                  >
                    {service.code}
                  </span>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#D2F34A]' : 'text-[#566478]'
                    }`}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="font-display font-semibold text-sm truncate">
                    {service.title}
                  </span>
                </span>
                <span
                  className={`text-xs shrink-0 ${
                    isSelected ? 'text-[#D2F34A]' : 'text-[#566478]'
                  }`}
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div
          id={`service-panel-${activeService.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${activeService.id}`}
          key={activeService.id}
          className="lg:col-span-8 rounded-2xl bg-white border border-[#D8E0EB] overflow-hidden shadow-sm animate-panel-enter"
        >
          {/* Visual */}
          <div className="relative bg-[#08152F] overflow-hidden">
            {activeService.isDiagram ? (
              <div className="p-6 sm:p-8 bg-[#08152F]">
                <SupplyChainDiagram compact />
              </div>
            ) : (
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-[#08152F]/90 backdrop-blur-xs border border-[#4069E8]/40 px-3 py-1.5 text-xs font-mono-tech text-[#D2F34A]">
              <span>SERVICE {activeService.code}</span>
              <span className="text-[#BAC7DF]">· DEMONSTRATION CONCEPT</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[#173D9E] text-xs font-mono-tech uppercase mb-2">
                  <ActiveIcon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>Illustrative Service Category</span>
                </div>
                <h3 className="text-service-heading text-[#08152F]">{activeService.title}</h3>
              </div>
            </div>

            <p className="mt-3 text-base text-[#566478] leading-relaxed">
              {activeService.description}
            </p>

            {/* Operational Capabilities */}
            <div className="mt-6 pt-6 border-t border-[#D8E0EB]">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#08152F] mb-3">
                Relevant Operational Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeService.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-sm text-[#202A38]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Applicable Business Categories & CTA */}
            <div className="mt-6 pt-6 border-t border-[#D8E0EB] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono-tech uppercase text-[#566478] mb-2">
                  Applicable Business Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeService.applicableCategories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2.5 py-1 rounded-md bg-[#E8EEFF] text-[#173D9E] text-xs font-medium"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                href="#contact"
                variant="primary"
                icon="arrow"
                onClick={() => onSelectForEnquiry?.(activeService.shortTitle)}
              >
                {activeService.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Accessible Accordion */}
      <div className="lg:hidden space-y-3">
        {services.map((service) => {
          const Icon = ICON_MAP[service.icon] || Truck;
          const isOpen = mobileOpenId === service.id;
          return (
            <div
              key={service.id}
              className="rounded-xl bg-white border border-[#D8E0EB] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-service-body-${service.id}`}
                onClick={() => setMobileOpenId(isOpen ? null : service.id)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-4 text-left min-h-[52px] transition-colors cursor-pointer ${
                  isOpen ? 'bg-[#08152F] text-white' : 'bg-white text-[#08152F]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono-tech text-xs font-semibold ${
                      isOpen ? 'text-[#D2F34A]' : 'text-[#173D9E]'
                    }`}
                  >
                    {service.code}
                  </span>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isOpen ? 'text-[#D2F34A]' : 'text-[#566478]'
                    }`}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="font-display font-bold text-base truncate">
                    {service.title}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#D2F34A]' : 'text-[#566478]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div id={`mobile-service-body-${service.id}`} className="p-4 sm:p-5 space-y-4">
                  {service.isDiagram ? (
                    <div className="rounded-lg bg-[#08152F] p-4">
                      <SupplyChainDiagram compact />
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#E9EDF3]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width={960}
                        height={600}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <p className="text-sm text-[#566478] leading-relaxed">{service.description}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-sm text-[#202A38]">
                        <CheckCircle2
                          className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {service.applicableCategories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2.5 py-1 rounded bg-[#E8EEFF] text-[#173D9E] text-xs font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <Button
                    href="#contact"
                    variant="primary"
                    icon="arrow"
                    className="w-full justify-center"
                    onClick={() => onSelectForEnquiry?.(service.shortTitle)}
                  >
                    {service.ctaLabel}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
