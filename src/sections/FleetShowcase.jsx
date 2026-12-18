import { useMemo, useState } from 'react';
import DemoNotice from '../components/DemoNotice';
import FleetCard from '../components/FleetCard';
import FleetDetails from '../components/FleetDetails';
import FleetFilter from '../components/FleetFilter';
import SectionHeading from '../components/SectionHeading';
import { FLEET_DATA, FLEET_FILTERS } from '../data/fleet';

export default function FleetShowcase() {
  const [activeFilter, setActiveFilter] = useState('All Vehicles');
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const counts = useMemo(() => {
    const map = { 'All Vehicles': FLEET_DATA.length };
    FLEET_FILTERS.slice(1).forEach((filter) => {
      map[filter] = FLEET_DATA.filter(
        (v) => v.filterCategory === filter || v.secondaryCategory === filter
      ).length;
    });
    return map;
  }, []);

  const filteredVehicles = useMemo(() => {
    if (activeFilter === 'All Vehicles') return FLEET_DATA;
    return FLEET_DATA.filter(
      (v) => v.filterCategory === activeFilter || v.secondaryCategory === activeFilter
    );
  }, [activeFilter]);

  const flagshipVehicle =
    activeFilter === 'All Vehicles'
      ? filteredVehicles.find((v) => v.featured)
      : null;

  const gridVehicles = flagshipVehicle
    ? filteredVehicles.filter((v) => v.id !== flagshipVehicle.id)
    : filteredVehicles;

  return (
    <section id="fleet" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Commercial Vehicle Catalogue"
            title="The Right Vehicle for Every Logistics Requirement."
            description="Review illustrative commercial vehicle categories from compact urban goods carriers to 32-foot container units and specialised trailers."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice
              text="Illustrative vehicle fleet — specifications and availability are for demonstration."
              variant="light"
            />
          </div>
        </div>

        {/* Category Filter Strip */}
        <FleetFilter
          filters={FLEET_FILTERS}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          counts={counts}
        />

        {/* Flagship Presentation when viewing All Vehicles */}
        {flagshipVehicle && (
          <div data-aos="fade-up">
            <FleetCard
              vehicle={flagshipVehicle}
              isFlagship={true}
              onViewDetails={setSelectedVehicle}
            />
          </div>
        )}

        {/* Alternating Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridVehicles.map((vehicle, idx) => (
            <div
              key={vehicle.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 3) * 60, 150)}
              className="flex"
            >
              <FleetCard
                vehicle={vehicle}
                isFlagship={false}
                onViewDetails={setSelectedVehicle}
              />
            </div>
          ))}
        </div>

        {/* Illustrative Dimensions & Verification Notice */}
        <div className="rounded-xl bg-[#F5F7FA] border border-[#D8E0EB] p-5 text-xs sm:text-sm text-[#566478] leading-relaxed">
          <strong className="text-[#08152F]">Specification Integrity Notice:</strong> These are
          illustrative vehicle categories and dimensions. Actual payload capacity, legal weight
          limits, cargo dimensions and vehicle suitability must be verified for the specific
          vehicle and transportation requirement.
        </div>
      </div>

      <FleetDetails
        vehicle={selectedVehicle}
        isOpen={Boolean(selectedVehicle)}
        onClose={() => setSelectedVehicle(null)}
      />
    </section>
  );
}
