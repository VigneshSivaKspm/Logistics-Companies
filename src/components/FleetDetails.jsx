import { CheckCircle2, Info } from 'lucide-react';
import AccessibleModal from './AccessibleModal';
import Button from './Button';

export default function FleetDetails({ vehicle, isOpen, onClose }) {
  if (!vehicle) return null;

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      title={vehicle.name}
      subtitle={`${vehicle.filterCategory} · Illustrative Vehicle Profile`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#E9EDF3] border border-[#D8E0EB]">
          <img
            src={vehicle.image}
            alt={vehicle.imageAlt}
            width={1000}
            height={560}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] p-4">
            <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
              Illustrative Body Length
            </p>
            <p className="mt-1 font-mono-tech font-bold text-base text-[#08152F]">
              {vehicle.bodyLength}
            </p>
          </div>
          <div className="rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] p-4">
            <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
              Body Configuration
            </p>
            <p className="mt-1 font-semibold text-sm text-[#08152F]">
              {vehicle.bodyConfiguration}
            </p>
          </div>
          <div className="rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] p-4">
            <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
              Typical Application
            </p>
            <p className="mt-1 font-semibold text-sm text-[#08152F]">
              {vehicle.typicalApplication}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#08152F] mb-3">
              Illustrative Cargo Examples
            </h4>
            <ul className="space-y-2">
              {vehicle.cargoExamples.map((cargo) => (
                <li key={cargo} className="flex items-start gap-2 text-sm text-[#202A38]">
                  <CheckCircle2 className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" strokeWidth={1.8} />
                  <span>{cargo}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#08152F] mb-3">
              Selection Considerations
            </h4>
            <ul className="space-y-2">
              {vehicle.considerations.map((note) => (
                <li key={note} className="flex items-start gap-2 text-sm text-[#566478]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#173D9E] mt-2 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-lg bg-[#E8EEFF] border border-[#D8E0EB] p-4 text-xs sm:text-sm text-[#10245C]">
          <Info className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" strokeWidth={1.8} />
          <p>
            Illustrative vehicle fleet — specifications and availability are for demonstration.
            Actual payload capacity, legal weight limits, cargo dimensions and vehicle suitability
            must be verified for the specific vehicle and transportation requirement.
          </p>
        </div>

        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <Button variant="secondary" icon={null} onClick={onClose}>
            Close Panel
          </Button>
          <Button href="#contact" variant="primary" icon="up-right" onClick={onClose}>
            Explore Freight Requirements
          </Button>
        </div>
      </div>
    </AccessibleModal>
  );
}
