export default function WarehouseIllustration({ zones, activeZoneId, onSelectZone }) {
  return (
    <div className="rounded-2xl bg-[#08152F] border border-[#10245C] p-6 sm:p-8 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="text-[11px] font-mono-tech uppercase text-[#D2F34A]">
            Conceptual Warehouse Floorplan
          </span>
          <h3 className="text-supporting-heading text-white mt-1">
            Functional Zone Architecture (Illustrative Only)
          </h3>
        </div>
        <span className="px-3 py-1 rounded bg-[#10245C] border border-[#4069E8]/35 text-xs font-mono-tech text-[#BAC7DF]">
          Non-Engineering Schematic
        </span>
      </div>

      {/* Interactive SVG schematic layout */}
      <div
        role="img"
        aria-label="Conceptual warehouse floorplan displaying Receiving area, Storage racks, Order preparation zone, Dispatch area and Returns processing area"
      >
        <svg viewBox="0 0 840 310" className="w-full h-auto" fill="none">
          <rect x="4" y="4" width="832" height="302" rx="12" fill="#0B1B3E" stroke="#4069E8" strokeOpacity="0.35" strokeWidth="1.5" />

          {/* Receiving Area */}
          <g onClick={() => onSelectZone('receiving')} className="cursor-pointer">
            <rect
              x="24"
              y="24"
              width="165"
              height="170"
              rx="8"
              fill={activeZoneId === 'receiving' ? '#173D9E' : '#10245C'}
              stroke={activeZoneId === 'receiving' ? '#D2F34A' : '#4069E8'}
              strokeWidth={activeZoneId === 'receiving' ? '2.5' : '1.5'}
            />
            <text x="40" y="52" fill="#D2F34A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              ZONE A
            </text>
            <text x="40" y="76" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
              Receiving Area
            </text>
            <text x="40" y="98" fill="#BAC7DF" fontSize="11" fontFamily="Public Sans, sans-serif">
              Inbound Unloading
            </text>
            <rect x="40" y="135" width="40" height="38" rx="4" fill="rgba(210,243,74,0.18)" stroke="#D2F34A" strokeWidth="1" />
            <rect x="88" y="135" width="40" height="38" rx="4" fill="rgba(210,243,74,0.18)" stroke="#D2F34A" strokeWidth="1" />
            <rect x="136" y="135" width="36" height="38" rx="4" fill="rgba(210,243,74,0.18)" stroke="#D2F34A" strokeWidth="1" />
          </g>

          {/* Storage Racks */}
          <g onClick={() => onSelectZone('racks')} className="cursor-pointer">
            <rect
              x="209"
              y="24"
              width="255"
              height="170"
              rx="8"
              fill={activeZoneId === 'racks' ? '#173D9E' : '#10245C'}
              stroke={activeZoneId === 'racks' ? '#D2F34A' : '#4069E8'}
              strokeWidth={activeZoneId === 'racks' ? '2.5' : '1.5'}
            />
            <text x="225" y="52" fill="#D2F34A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              ZONE B
            </text>
            <text x="225" y="76" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
              Storage Racks
            </text>
            <text x="225" y="98" fill="#BAC7DF" fontSize="11" fontFamily="Public Sans, sans-serif">
              Pallet &amp; Shelving Aisles
            </text>
            {[0, 1, 2, 3].map((row) => (
              <rect
                key={row}
                x="225"
                y={116 + row * 16}
                width="220"
                height="9"
                rx="2"
                fill="rgba(64,105,232,0.38)"
              />
            ))}
          </g>

          {/* Order Preparation Zone */}
          <g onClick={() => onSelectZone('preparation')} className="cursor-pointer">
            <rect
              x="484"
              y="24"
              width="160"
              height="170"
              rx="8"
              fill={activeZoneId === 'preparation' ? '#173D9E' : '#10245C'}
              stroke={activeZoneId === 'preparation' ? '#D2F34A' : '#4069E8'}
              strokeWidth={activeZoneId === 'preparation' ? '2.5' : '1.5'}
            />
            <text x="500" y="52" fill="#D2F34A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              ZONE C
            </text>
            <text x="500" y="76" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
              Order Prep
            </text>
            <text x="500" y="98" fill="#BAC7DF" fontSize="11" fontFamily="Public Sans, sans-serif">
              Consolidation &amp; Packing
            </text>
            <circle cx="534" cy="148" r="18" fill="rgba(210,243,74,0.16)" stroke="#D2F34A" strokeWidth="1.2" />
            <circle cx="586" cy="148" r="18" fill="rgba(210,243,74,0.16)" stroke="#D2F34A" strokeWidth="1.2" />
          </g>

          {/* Dispatch Area */}
          <g onClick={() => onSelectZone('dispatch')} className="cursor-pointer">
            <rect
              x="664"
              y="24"
              width="152"
              height="262"
              rx="8"
              fill={activeZoneId === 'dispatch' ? '#173D9E' : '#10245C'}
              stroke={activeZoneId === 'dispatch' ? '#D2F34A' : '#4069E8'}
              strokeWidth={activeZoneId === 'dispatch' ? '2.5' : '1.5'}
            />
            <text x="680" y="52" fill="#D2F34A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              ZONE D
            </text>
            <text x="680" y="76" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
              Dispatch Area
            </text>
            <text x="680" y="98" fill="#BAC7DF" fontSize="11" fontFamily="Public Sans, sans-serif">
              Outbound Bays
            </text>
            {[0, 1, 2].map((bay) => (
              <rect
                key={bay}
                x="680"
                y={124 + bay * 48}
                width="120"
                height="32"
                rx="4"
                fill="rgba(210,243,74,0.15)"
                stroke="#D2F34A"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Returns Processing Area */}
          <g onClick={() => onSelectZone('returns')} className="cursor-pointer">
            <rect
              x="24"
              y="214"
              width="620"
              height="72"
              rx="8"
              fill={activeZoneId === 'returns' ? '#173D9E' : '#10245C'}
              stroke={activeZoneId === 'returns' ? '#D2F34A' : '#4069E8'}
              strokeWidth={activeZoneId === 'returns' ? '2.5' : '1.5'}
            />
            <text x="40" y="244" fill="#D2F34A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              ZONE E
            </text>
            <text x="108" y="244" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="Archivo, sans-serif">
              Returns Processing Area
            </text>
            <text x="40" y="266" fill="#BAC7DF" fontSize="11" fontFamily="Public Sans, sans-serif">
              Inspection, sorting and reverse-logistics documentation staging
            </text>
          </g>

          {/* Flow Arrows */}
          <path d="M 189 108 L 209 108" stroke="#D2F34A" strokeWidth="2.5" />
          <path d="M 464 108 L 484 108" stroke="#D2F34A" strokeWidth="2.5" />
          <path d="M 644 108 L 664 108" stroke="#D2F34A" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Accessible Zone Selector Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {zones.map((zone) => {
          const isActive = zone.id === activeZoneId;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => onSelectZone(zone.id)}
              aria-pressed={isActive}
              className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-display font-semibold border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#D2F34A] border-[#D2F34A] text-[#08152F]'
                  : 'bg-[#10245C] border-[#4069E8]/35 text-white hover:border-[#D2F34A]'
              }`}
            >
              {zone.code}: {zone.name}
            </button>
          );
        })}
      </div>

      {zones.map((zone) =>
        zone.id === activeZoneId ? (
          <p key={zone.id} className="mt-3 text-sm text-[#BAC7DF]">
            <strong className="text-white">{zone.name}:</strong> {zone.description}
          </p>
        ) : null
      )}
    </div>
  );
}
