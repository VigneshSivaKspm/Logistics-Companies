import { useState } from 'react';
import { MapPin } from 'lucide-react';
import DemoNotice from '../components/DemoNotice';
import NetworkVisualisation from '../components/NetworkVisualisation';
import RouteDirectory from '../components/RouteDirectory';
import SectionHeading from '../components/SectionHeading';
import { NETWORK_MAP_POINTS, NETWORK_REGIONS } from '../data/networkLocations';
import { EXAMPLE_ROUTES } from '../data/routes';

export default function LogisticsNetwork() {
  const [activeRegionId, setActiveRegionId] = useState(NETWORK_REGIONS[0].id);

  const currentRegion =
    NETWORK_REGIONS.find((r) => r.id === activeRegionId) || NETWORK_REGIONS[0];

  return (
    <section
      id="network"
      className="section-spacing bg-[#10245C] text-white relative overflow-hidden bg-route-grid-dark"
    >
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Conceptual Coverage"
            title="Connecting Industries Across a Wider Network."
            description="Select a regional cluster to explore illustrative industrial nodes and sample corridor pairings across Tamil Nadu, Southern India and pan-India commercial hubs."
            theme="dark"
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice
              variant="dark"
              text="Conceptual logistics network — locations represent illustrative coverage, not verified service branches."
            />
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter conceptual logistics network by region"
          className="flex flex-wrap gap-2"
        >
          {NETWORK_REGIONS.map((region) => {
            const isActive = region.id === activeRegionId;
            return (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveRegionId(region.id)}
                className={`min-h-[44px] px-4 py-2 rounded-md text-xs sm:text-sm font-display font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#D2F34A] border-[#D2F34A] text-[#08152F]'
                    : 'bg-[#08152F]/70 border-[#4069E8]/35 text-[#BAC7DF] hover:text-white hover:border-[#D2F34A]'
                }`}
              >
                {region.label}
              </button>
            );
          })}
        </div>

        {/* Main Split Layout: Schematic Visualisation + Nodes & Route Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div data-aos="fade-up" className="lg:col-span-6">
            <NetworkVisualisation
              points={NETWORK_MAP_POINTS}
              activeRegionId={activeRegionId}
              activeNodes={currentRegion.nodes}
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-6 space-y-6">
            {/* Selected Region Locations Panel */}
            <div className="rounded-xl bg-[#08152F]/80 border border-[#4069E8]/35 p-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono-tech uppercase text-[#D2F34A]">
                  Selected Region Cluster
                </span>
                <span className="text-xs font-mono-tech text-[#BAC7DF]">
                  {currentRegion.nodes.length} Example Locations
                </span>
              </div>
              <h3 className="text-supporting-heading text-white">{currentRegion.label}</h3>
              <p className="mt-1.5 text-sm text-[#BAC7DF]">{currentRegion.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {currentRegion.nodes.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#10245C] border border-[#4069E8]/35 text-xs font-medium text-white"
                  >
                    <MapPin className="w-3 h-3 text-[#D2F34A]" aria-hidden="true" />
                    <span>{city}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Route Directory */}
            <RouteDirectory routes={EXAMPLE_ROUTES} activeRegionId={activeRegionId} />
          </div>
        </div>
      </div>
    </section>
  );
}
