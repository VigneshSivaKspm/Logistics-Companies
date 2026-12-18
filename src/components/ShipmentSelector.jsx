import { ScanBarcode } from 'lucide-react';

export default function ShipmentSelector({
  shipments,
  selectedReference,
  onSelect,
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <label
          htmlFor="demo-shipment-select"
          className="text-xs font-mono-tech uppercase tracking-wider text-[#566478]"
        >
          Select Fictional Demonstration Reference
        </label>
        <span className="text-xs text-[#566478]">
          3 predefined sample consignments available
        </span>
      </div>

      {/* Accessible Button Group for Desktop & Mobile + Synchronized Select */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="group" aria-label="Sample shipment references">
        {shipments.map((shipment) => {
          const isSelected = shipment.reference === selectedReference;
          return (
            <button
              key={shipment.reference}
              type="button"
              onClick={() => onSelect(shipment.reference)}
              aria-pressed={isSelected}
              className={`flex items-start justify-between gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#173D9E] ${
                isSelected
                  ? 'bg-[#08152F] border-[#08152F] text-white shadow-md'
                  : 'bg-[#F5F7FA] border-[#D8E0EB] text-[#202A38] hover:border-[#173D9E] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <ScanBarcode
                    className={`w-4 h-4 ${isSelected ? 'text-[#D2F34A]' : 'text-[#173D9E]'}`}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="font-mono-tech font-semibold text-sm">
                    {shipment.reference}
                  </span>
                </div>
                <p
                  className={`mt-1.5 text-xs font-medium ${
                    isSelected ? 'text-[#BAC7DF]' : 'text-[#566478]'
                  }`}
                >
                  {shipment.origin} → {shipment.destination}
                </p>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-semibold shrink-0 ${
                  isSelected
                    ? 'bg-[#D2F34A] text-[#08152F]'
                    : 'bg-white border border-[#D8E0EB] text-[#173D9E]'
                }`}
              >
                {shipment.currentStatus === 'Processing at Distribution Hub'
                  ? 'At Hub'
                  : shipment.currentStatus}
              </span>
            </button>
          );
        })}
      </div>

      {/* Screen-reader friendly native select synced to same state */}
      <div className="sr-only">
        <select
          id="demo-shipment-select"
          value={selectedReference}
          onChange={(e) => onSelect(e.target.value)}
        >
          {shipments.map((s) => (
            <option key={s.reference} value={s.reference}>
              {s.reference} — {s.origin} to {s.destination} ({s.currentStatus})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
