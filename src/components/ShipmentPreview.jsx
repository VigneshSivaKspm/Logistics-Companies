import { MapPin, Package, Truck } from 'lucide-react';
import TrackingTimeline from './TrackingTimeline';

export default function ShipmentPreview({ shipment }) {
  const progressRatio = (shipment.activeStageIndex + 1) / 5;
  const lineEnd = 60 + 480 * progressRatio;

  return (
    <div key={shipment.reference} className="mt-6 animate-panel-enter">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Sample Metadata Card */}
        <div className="lg:col-span-5 rounded-xl bg-[#F5F7FA] border border-[#D8E0EB] p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8E0EB]">
              <div>
                <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
                  Sample Reference
                </p>
                <p className="font-mono-tech font-bold text-lg text-[#08152F]">
                  {shipment.reference}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-md text-xs font-semibold ${
                  shipment.currentStatus === 'Delivered'
                    ? 'bg-[#27704B] text-white'
                    : shipment.currentStatus === 'In Transit'
                      ? 'bg-[#173D9E] text-white'
                      : 'bg-[#D2F34A] text-[#08152F]'
                }`}
              >
                {shipment.currentStatus}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-[#566478] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#173D9E]" aria-hidden="true" />
                  Origin (Sample)
                </dt>
                <dd className="font-display font-bold text-[#08152F] mt-0.5">
                  {shipment.origin}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#566478] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#27704B]" aria-hidden="true" />
                  Destination (Sample)
                </dt>
                <dd className="font-display font-bold text-[#08152F] mt-0.5">
                  {shipment.destination}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-[#566478] flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#173D9E]" aria-hidden="true" />
                  Service Type
                </dt>
                <dd className="font-semibold text-[#202A38] mt-0.5">{shipment.serviceType}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-[#566478] flex items-center gap-1">
                  <Package className="w-3.5 h-3.5 text-[#173D9E]" aria-hidden="true" />
                  Illustrative Cargo Category
                </dt>
                <dd className="font-semibold text-[#202A38] mt-0.5">{shipment.cargoCategory}</dd>
              </div>
            </dl>
          </div>

          <p className="mt-4 pt-3 border-t border-[#D8E0EB] text-xs font-mono-tech text-[#566478]">
            {shipment.illustrativeVehicle}
          </p>
        </div>

        {/* Original SVG Route Visualisation */}
        <div className="lg:col-span-7 rounded-xl bg-[#08152F] border border-[#10245C] p-5 flex flex-col justify-between text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <span className="text-[11px] font-mono-tech uppercase text-[#D2F34A]">
                Conceptual Route Visualisation
              </span>
              <h4 className="font-display font-bold text-base text-white">
                {shipment.origin} ({shipment.originCode}) → {shipment.destination} ({shipment.destinationCode})
              </h4>
            </div>
            <span className="text-[11px] font-mono-tech text-[#BAC7DF] bg-[#10245C] px-2.5 py-1 rounded">
              No Live GPS Data
            </span>
          </div>

          <div
            role="img"
            aria-label={`Illustrative static corridor map from ${shipment.origin} through ${shipment.intermediateNodes.join(' and ')} to ${shipment.destination}, currently showing sample stage ${shipment.currentStatus}`}
          >
            <svg viewBox="0 0 600 170" className="w-full h-auto" fill="none">
              <defs>
                <pattern id="tracking-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(64,105,232,0.16)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="600" height="170" rx="10" fill="url(#tracking-grid)" />

              {/* Baseline route */}
              <line
                x1="60"
                y1="86"
                x2="540"
                y2="86"
                stroke="rgba(186, 199, 223, 0.35)"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              {/* Progress segment */}
              <line
                x1="60"
                y1="86"
                x2={lineEnd}
                y2="86"
                stroke="#D2F34A"
                strokeWidth="3.5"
              />

              {/* Origin Node */}
              <circle cx="60" cy="86" r="10" fill="rgba(210,243,74,0.22)" />
              <circle cx="60" cy="86" r="5.5" fill="#D2F34A" />
              <text x="60" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Archivo, sans-serif">
                {shipment.origin}
              </text>
              <text x="60" y="114" textAnchor="middle" fill="#BAC7DF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                ORIGIN ({shipment.originCode})
              </text>

              {/* Intermediate Nodes */}
              <circle cx="220" cy="86" r="5" fill={shipment.activeStageIndex >= 1 ? '#D2F34A' : '#4069E8'} stroke="#08152F" strokeWidth="1.5" />
              <text x="220" y="64" textAnchor="middle" fill="#BAC7DF" fontSize="11" fontFamily="Public Sans, sans-serif">
                {shipment.intermediateNodes[0]}
              </text>
              <text x="220" y="112" textAnchor="middle" fill="#BAC7DF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                CORRIDOR NODE
              </text>

              <circle cx="380" cy="86" r="5" fill={shipment.activeStageIndex >= 3 ? '#D2F34A' : '#4069E8'} stroke="#08152F" strokeWidth="1.5" />
              <text x="380" y="64" textAnchor="middle" fill="#BAC7DF" fontSize="11" fontFamily="Public Sans, sans-serif">
                {shipment.intermediateNodes[1]}
              </text>
              <text x="380" y="112" textAnchor="middle" fill="#BAC7DF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                HUB CHECK
              </text>

              {/* Destination Node */}
              <circle
                cx="540"
                cy="86"
                r="10"
                fill={shipment.activeStageIndex === 4 ? 'rgba(39,112,75,0.45)' : 'rgba(64,105,232,0.28)'}
              />
              <circle
                cx="540"
                cy="86"
                r="5.5"
                fill={shipment.activeStageIndex === 4 ? '#D2F34A' : '#4069E8'}
              />
              <text x="540" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Archivo, sans-serif">
                {shipment.destination}
              </text>
              <text x="540" y="114" textAnchor="middle" fill="#BAC7DF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                DEST ({shipment.destinationCode})
              </text>

              {/* Current stage indicator marker */}
              <rect
                x={Math.min(Math.max(lineEnd - 54, 16), 476)}
                y="132"
                width="108"
                height="22"
                rx="4"
                fill="#10245C"
                stroke="#D2F34A"
                strokeWidth="1"
              />
              <text
                x={Math.min(Math.max(lineEnd, 70), 530)}
                y="147"
                textAnchor="middle"
                fill="#D2F34A"
                fontSize="10"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {shipment.currentStatus.toUpperCase().slice(0, 14)}
              </text>
            </svg>
          </div>

          <p className="mt-2 text-xs text-[#BAC7DF]">
            {shipment.distanceConcept} — Static schematic diagram for presentation only.
          </p>
        </div>
      </div>

      <TrackingTimeline shipment={shipment} />
    </div>
  );
}
