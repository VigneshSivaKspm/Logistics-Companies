export default function ConnectedRoute({
  nodes = [],
  variant = 'hero',
  className = '',
}) {
  if (variant === 'divider') {
    return (
      <div className={`w-full overflow-hidden py-1 ${className}`} aria-hidden="true">
        <svg viewBox="0 0 1200 24" className="w-full h-6" fill="none" preserveAspectRatio="none">
          <line x1="0" y1="12" x2="1200" y2="12" stroke="#D8E0EB" strokeWidth="1" />
          <line x1="120" y1="12" x2="480" y2="12" stroke="#4069E8" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="120" cy="12" r="3.5" fill="#173D9E" />
          <circle cx="300" cy="12" r="3.5" fill="#4069E8" />
          <circle cx="480" cy="12" r="4" fill="#D2F34A" stroke="#08152F" strokeWidth="1.5" />
          <circle cx="920" cy="12" r="3" fill="#D8E0EB" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border border-[#4069E8]/35 bg-[#08152F]/85 backdrop-blur-md p-5 sm:p-6 ${className}`}
      role="img"
      aria-label="Illustrative transportation network diagram showing example logistics nodes Coimbatore, Salem, Bengaluru, Chennai and Hyderabad"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-tech-meta uppercase text-[#D2F34A] block">
            NEXTRoute Concept
          </span>
          <p className="text-sm font-display font-semibold text-white">
            Illustrative transportation network.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-[#10245C] border border-[#4069E8]/40 text-[11px] font-mono-tech text-[#BAC7DF]">
          Example Nodes
        </span>
      </div>

      <svg viewBox="0 0 400 275" className="w-full h-auto" fill="none">
        {/* Subtle grid */}
        <defs>
          <pattern id="hero-route-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(64,105,232,0.14)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="275" rx="8" fill="url(#hero-route-grid)" />

        {/* Corridor pathways */}
        <path
          d="M 64 235 L 158 192 L 192 120 L 256 46"
          stroke="#4069E8"
          strokeWidth="2"
          strokeDasharray="6 4"
          className="animate-route-draw"
        />
        <path
          d="M 158 192 L 344 168 L 256 46"
          stroke="#D2F34A"
          strokeWidth="2"
          className="animate-route-draw"
        />
        <path
          d="M 192 120 L 344 168"
          stroke="#BAC7DF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Nodes */}
        {nodes.map((node, index) => {
          const isHighlight = index === 0 || index === 3 || index === 4;
          return (
            <g key={node.id} className="route-node-group">
              <circle
                cx={node.x}
                cy={node.y}
                r={isHighlight ? 11 : 8}
                fill={isHighlight ? 'rgba(210, 243, 74, 0.16)' : 'rgba(64, 105, 232, 0.22)'}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={isHighlight ? 5 : 4}
                fill={isHighlight ? '#D2F34A' : '#4069E8'}
                stroke="#08152F"
                strokeWidth="1.5"
                className="route-node-dot"
              />
              <text
                x={node.x + (node.x > 290 ? -12 : 12)}
                y={node.y + 4}
                textAnchor={node.x > 290 ? 'end' : 'start'}
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="600"
                fontFamily="Public Sans, sans-serif"
              >
                {node.name}
              </text>
              <text
                x={node.x + (node.x > 290 ? -12 : 12)}
                y={node.y + 16}
                textAnchor={node.x > 290 ? 'end' : 'start'}
                fill="#BAC7DF"
                fontSize="9.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.code} · SAMPLE
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-3 text-[11px] font-mono-tech text-[#BAC7DF]/80">
        Locations shown are example corridor nodes for demonstration, not verified service branches.
      </p>
    </div>
  );
}
