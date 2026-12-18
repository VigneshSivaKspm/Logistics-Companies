import {
  Building2,
  ClipboardCheck,
  FileText,
  Package,
  PackageCheck,
  Truck,
  Warehouse,
} from 'lucide-react';

export default function SupplyChainDiagram({ compact = false }) {
  const nodes = [
    { label: 'Supplier Location', sub: 'Origin', icon: Building2 },
    { label: 'Freight Vehicle', sub: 'Line-Haul', icon: Truck },
    { label: 'Corridor Route', sub: 'Transit', icon: ClipboardCheck },
    { label: 'Distribution Hub', sub: 'Warehousing', icon: Warehouse },
    { label: 'Local Delivery', sub: 'Last-Mile', icon: Package },
    { label: 'Final Destination', sub: 'Handover', icon: PackageCheck },
  ];

  return (
    <div
      className="w-full"
      role="img"
      aria-label="Connected supply chain illustration showing movement from supplier location through freight vehicle, corridor route, distribution warehouse and local delivery vehicle to final destination"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono-tech uppercase text-[#D2F34A]">
          Connected Route Architecture
        </span>
        <span className="text-[11px] font-mono-tech text-[#BAC7DF]">
          Conceptual End-to-End Flow
        </span>
      </div>

      {/* Desktop connected SVG flow */}
      <div className="hidden md:block">
        <svg viewBox="0 0 900 130" className="w-full h-auto" fill="none">
          <line
            x1="75"
            y1="44"
            x2="825"
            y2="44"
            stroke="#4069E8"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          {nodes.map((node, idx) => {
            const x = 75 + idx * 150;
            const isLime = idx === 0 || idx === 3 || idx === 5;
            return (
              <g key={node.label}>
                <circle
                  cx={x}
                  cy="44"
                  r="18"
                  fill={isLime ? '#D2F34A' : '#10245C'}
                  stroke={isLime ? '#08152F' : '#4069E8'}
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y="48"
                  textAnchor="middle"
                  fill={isLime ? '#08152F' : '#FFFFFF'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  0{idx + 1}
                </text>
                <text
                  x={x}
                  y="86"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Archivo, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={x}
                  y="104"
                  textAnchor="middle"
                  fill="#BAC7DF"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile stacked representation */}
      <div className={`grid ${compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'} gap-3 md:hidden`}>
        {nodes.map((node, idx) => {
          const Icon = node.icon || FileText;
          return (
            <div
              key={node.label}
              className="flex items-center gap-3 rounded-lg bg-[#10245C] border border-[#4069E8]/35 px-3.5 py-3 text-white"
            >
              <div className="w-8 h-8 rounded-md bg-[#D2F34A] text-[#08152F] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono-tech text-[#BAC7DF]">
                  0{idx + 1} · {node.sub}
                </p>
                <p className="text-sm font-display font-bold">{node.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
