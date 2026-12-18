export default function NetworkVisualisation({
  points,
  activeRegionId,
  activeNodes,
}) {
  const activeSet = new Set(activeNodes);

  // Corridor links between primary conceptual hubs (schematic only)
  const corridors = [
    ['Delhi', 'Jaipur'],
    ['Delhi', 'Lucknow'],
    ['Delhi', 'Ahmedabad'],
    ['Delhi', 'Kolkata'],
    ['Ahmedabad', 'Surat'],
    ['Surat', 'Mumbai'],
    ['Mumbai', 'Pune'],
    ['Pune', 'Hyderabad'],
    ['Pune', 'Hubballi'],
    ['Kolkata', 'Bhubaneswar'],
    ['Bhubaneswar', 'Visakhapatnam'],
    ['Visakhapatnam', 'Vijayawada'],
    ['Vijayawada', 'Hyderabad'],
    ['Vijayawada', 'Chennai'],
    ['Hyderabad', 'Bengaluru'],
    ['Hubballi', 'Bengaluru'],
    ['Bengaluru', 'Hosur'],
    ['Bengaluru', 'Mysuru'],
    ['Hosur', 'Chennai'],
    ['Hosur', 'Salem'],
    ['Salem', 'Erode'],
    ['Erode', 'Tiruppur'],
    ['Tiruppur', 'Coimbatore'],
    ['Coimbatore', 'Palakkad'],
    ['Palakkad', 'Kochi'],
    ['Salem', 'Tiruchirappalli'],
    ['Erode', 'Karur'],
    ['Karur', 'Madurai'],
    ['Madurai', 'Thoothukudi'],
    ['Chennai', 'Tiruchirappalli'],
  ];

  const pointMap = Object.fromEntries(points.map((p) => [p.name, p]));

  return (
    <div
      className="rounded-2xl bg-[#08152F] border border-[#4069E8]/35 p-4 sm:p-6 relative overflow-hidden"
      role="img"
      aria-label="Conceptual pan-India logistics corridor schematic showing illustrative example cities across Tamil Nadu, Karnataka, Kerala, Andhra Pradesh, Telangana, Western, Northern and Eastern India"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-[11px] font-mono-tech uppercase text-[#D2F34A]">
            NEXTRoute Schematic Corridor Topology
          </span>
          <p className="text-xs text-[#BAC7DF]">
            Stylised hub-to-hub schematic (illustrative nodes only; no territorial boundary drawing or live routing)
          </p>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono-tech text-[#BAC7DF]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D2F34A]" /> Selected Region
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4069E8]" /> Corridor Node
          </span>
        </div>
      </div>

      {/* Responsive SVG Schematic */}
      <svg viewBox="40 100 540 660" className="w-full h-auto max-h-[540px]" fill="none">
        <defs>
          <pattern id="network-schematic-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(64,105,232,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="40" y="100" width="540" height="660" rx="12" fill="url(#network-schematic-grid)" />

        {/* Quadrant compass indicators */}
        <text x="64" y="132" fill="rgba(186,199,223,0.45)" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          NORTH CORRIDOR EXAMPLE
        </text>
        <text x="64" y="420" fill="rgba(186,199,223,0.45)" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          WEST CORRIDOR
        </text>
        <text x="415" y="304" fill="rgba(186,199,223,0.45)" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          EAST CORRIDOR
        </text>
        <text x="385" y="695" fill="rgba(186,199,223,0.45)" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          SOUTH INDUSTRIAL CLUSTER
        </text>

        {/* Corridor Lines */}
        {corridors.map(([fromName, toName]) => {
          const from = pointMap[fromName];
          const to = pointMap[toName];
          if (!from || !to) return null;
          const isLit =
            activeRegionId === 'all' ||
            (activeSet.has(fromName) && activeSet.has(toName)) ||
            activeSet.has(fromName) ||
            activeSet.has(toName);

          return (
            <line
              key={`${fromName}-${toName}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isLit ? '#4069E8' : 'rgba(186,199,223,0.18)'}
              strokeWidth={isLit ? 1.8 : 1}
              strokeDasharray={isLit ? undefined : '4 4'}
            />
          );
        })}

        {/* Hub Nodes */}
        {points.map((pt) => {
          const isHighlighted = activeRegionId === 'all' ? pt.primary : activeSet.has(pt.name);
          const showLabel =
            activeRegionId === 'all' ? pt.primary || pt.name === 'Coimbatore' || pt.name === 'Madurai' || pt.name === 'Pune' : activeSet.has(pt.name);

          // Offset labels neatly to reduce overlap in South TN cluster
          let dx = 10;
          let dy = 3;
          let anchor = 'start';
          if (['Coimbatore', 'Palakkad', 'Kochi', 'Mysuru', 'Hubballi', 'Jaipur', 'Ahmedabad', 'Surat', 'Mumbai'].includes(pt.name)) {
            dx = -10;
            anchor = 'end';
          }
          if (pt.name === 'Tiruppur') {
            dx = -10;
            dy = 12;
            anchor = 'end';
          }
          if (pt.name === 'Erode') {
            dx = 8;
            dy = -6;
          }
          if (pt.name === 'Karur') {
            dx = 8;
            dy = 11;
          }
          if (pt.name === 'Hosur') {
            dx = 10;
            dy = 8;
          }
          if (pt.name === 'Salem') {
            dx = 10;
            dy = -2;
          }

          return (
            <g key={pt.name} className="route-node-group">
              {isHighlighted && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={10}
                  fill="rgba(210, 243, 74, 0.16)"
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHighlighted ? 5 : 3.5}
                fill={isHighlighted ? '#D2F34A' : '#4069E8'}
                stroke="#08152F"
                strokeWidth="1.5"
                className="route-node-dot"
              />
              {showLabel && (
                <text
                  x={pt.x + dx}
                  y={pt.y + dy}
                  textAnchor={anchor}
                  fill={isHighlighted ? '#FFFFFF' : '#BAC7DF'}
                  fontSize={isHighlighted ? '11.5' : '10'}
                  fontWeight={isHighlighted ? '700' : '500'}
                  fontFamily="Public Sans, sans-serif"
                >
                  {pt.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
