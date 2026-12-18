import { ArrowRight, Ruler, Truck } from 'lucide-react';

export default function FleetCard({ vehicle, isFlagship = false, onViewDetails }) {
  if (isFlagship) {
    return (
      <article className="fleet-card-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 fleet-image-zoom bg-[#E9EDF3] relative overflow-hidden">
          <img
            src={vehicle.image}
            alt={vehicle.imageAlt}
            width={1200}
            height={750}
            loading="lazy"
            className="w-full h-full object-cover min-h-[260px] lg:min-h-[380px]"
          />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-[#08152F]/90 px-3 py-1.5 text-xs font-mono-tech text-[#D2F34A]">
            <span>FLAGSHIP DEMONSTRATION UNIT</span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono-tech uppercase text-[#173D9E] font-semibold">
                {vehicle.filterCategory}
              </span>
              <span className="px-2.5 py-1 rounded bg-[#E8EEFF] text-[#173D9E] font-mono-tech text-xs font-semibold">
                {vehicle.bodyLength}
              </span>
            </div>

            <h3 className="text-fleet-heading text-[#08152F]">{vehicle.name}</h3>
            <p className="mt-2 text-sm text-[#566478]">{vehicle.bodyConfiguration}</p>

            {/* Technical spec strip */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] p-4">
              <div>
                <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
                  Illustrative Length
                </p>
                <p className="font-mono-tech font-bold text-sm text-[#08152F] mt-0.5">
                  {vehicle.bodyLength}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
                  Typical Application
                </p>
                <p className="font-semibold text-sm text-[#08152F] mt-0.5">
                  {vehicle.typicalApplication}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-mono-tech uppercase text-[#566478] mb-2">
                Selection Considerations
              </p>
              <ul className="space-y-1.5 text-sm text-[#202A38]">
                {vehicle.considerations.slice(0, 2).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#173D9E] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#D8E0EB] flex items-center justify-between gap-4">
            <span className="text-xs text-[#566478]">Illustrative specifications</span>
            <button
              type="button"
              onClick={() => onViewDetails(vehicle)}
              className="btn-primary-lime"
            >
              <span>View Vehicle Details</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="fleet-card-surface overflow-hidden flex flex-col justify-between">
      <div>
        <div className="fleet-image-zoom aspect-[16/10] w-full bg-[#E9EDF3] overflow-hidden relative">
          <img
            src={vehicle.image}
            alt={vehicle.imageAlt}
            width={800}
            height={500}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-[#08152F]/85 text-[#D2F34A] font-mono-tech text-[11px]">
            {vehicle.bodyLength}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[#173D9E] uppercase mb-1.5">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
              {vehicle.filterCategory}
            </span>
          </div>

          <h3 className="font-display font-bold text-xl text-[#08152F] leading-snug">
            {vehicle.name}
          </h3>
          <p className="mt-1 text-xs text-[#566478]">{vehicle.bodyConfiguration}</p>

          <div className="mt-4 pt-4 border-t border-[#D8E0EB] space-y-2">
            <div className="flex items-start gap-2 text-sm">
              <Ruler className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <span className="text-xs text-[#566478] block">Typical Cargo Application</span>
                <span className="font-semibold text-[#202A38]">{vehicle.typicalApplication}</span>
              </div>
            </div>
            <p className="text-xs text-[#566478] leading-relaxed">
              {vehicle.considerations[0]}
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <button
          type="button"
          onClick={() => onViewDetails(vehicle)}
          className="btn-secondary-cobalt w-full justify-between"
        >
          <span>View Vehicle Details</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
