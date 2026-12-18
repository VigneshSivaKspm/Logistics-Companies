import { CheckCircle2, Info } from 'lucide-react';
import Button from './Button';

export default function IndustrySelector({
  industries,
  selectedId,
  onSelect,
  onSelectForEnquiry,
}) {
  const active = industries.find((ind) => ind.id === selectedId) || industries[0];

  return (
    <div className="space-y-8">
      {/* Horizontal / Grid Selector Buttons */}
      <div
        role="tablist"
        aria-label="Industry Logistics Sectors"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
      >
        {industries.map((industry) => {
          const isSelected = industry.id === active.id;
          return (
            <button
              key={industry.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`industry-panel-${industry.id}`}
              onClick={() => onSelect(industry.id)}
              className={`min-h-[52px] px-3.5 py-2.5 rounded-lg border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#173D9E] ${
                isSelected
                  ? 'bg-[#08152F] border-[#08152F] text-white shadow-sm'
                  : 'bg-white border-[#D8E0EB] text-[#202A38] hover:border-[#173D9E] hover:bg-[#F5F7FA]'
              }`}
            >
              <span
                className={`block font-mono-tech text-[11px] font-semibold ${
                  isSelected ? 'text-[#D2F34A]' : 'text-[#173D9E]'
                }`}
              >
                {industry.code}
              </span>
              <span className="block font-display font-semibold text-xs sm:text-sm leading-tight mt-0.5 line-clamp-2">
                {industry.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Industry Spotlight */}
      <div
        key={active.id}
        id={`industry-panel-${active.id}`}
        role="tabpanel"
        className="rounded-2xl bg-white border border-[#D8E0EB] overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-panel-enter shadow-xs"
      >
        <div className="lg:col-span-6 bg-[#E9EDF3] relative overflow-hidden">
          <img
            src={active.image}
            alt={active.imageAlt}
            width={960}
            height={640}
            loading="lazy"
            className="w-full h-full object-cover min-h-[260px] lg:min-h-[420px]"
          />
          <div className="absolute top-4 left-4 rounded-md bg-[#08152F]/90 px-3 py-1.5 text-xs font-mono-tech text-[#D2F34A]">
            SECTOR {active.code} · {active.name.toUpperCase()}
          </div>
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <h3 className="text-service-heading text-[#08152F]">{active.name}</h3>
            <p className="mt-3 text-base text-[#566478] leading-relaxed">
              {active.description}
            </p>

            <div className="mt-6 pt-6 border-t border-[#D8E0EB]">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#08152F] mb-3">
                Illustrative Logistics Solutions
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {active.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-2 text-sm text-[#202A38]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="text-xs font-mono-tech uppercase text-[#566478] mb-2">
                Typical Cargo Categories (Illustrative)
              </p>
              <div className="flex flex-wrap gap-2">
                {active.typicalCargo.map((cargo) => (
                  <span
                    key={cargo}
                    className="px-2.5 py-1 rounded bg-[#F5F7FA] border border-[#D8E0EB] text-xs font-medium text-[#202A38]"
                  >
                    {cargo}
                  </span>
                ))}
              </div>
            </div>

            {active.disclaimer && (
              <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#E8EEFF] border border-[#D8E0EB] p-3 text-xs text-[#10245C]">
                <Info className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{active.disclaimer}</span>
              </div>
            )}
          </div>

          <div className="mt-7 pt-5 border-t border-[#D8E0EB]">
            <Button
              href="#contact"
              variant="primary"
              icon="arrow"
              onClick={() => onSelectForEnquiry?.(active.name)}
            >
              {active.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
