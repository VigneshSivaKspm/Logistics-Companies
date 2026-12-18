export default function FleetFilter({
  filters,
  activeFilter,
  onFilterChange,
  counts,
}) {
  return (
    <div
      role="group"
      aria-label="Filter commercial vehicles by category"
      className="flex flex-wrap items-center gap-2.5"
    >
      {filters.map((filter) => {
        const isActive = filter === activeFilter;
        const count = counts[filter] ?? 0;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md text-sm font-display font-semibold border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#173D9E] ${
              isActive
                ? 'bg-[#08152F] border-[#08152F] text-[#D2F34A] shadow-xs'
                : 'bg-white border-[#D8E0EB] text-[#202A38] hover:border-[#173D9E] hover:bg-[#F5F7FA]'
            }`}
          >
            <span>{filter}</span>
            <span
              className={`font-mono-tech text-xs px-1.5 py-0.5 rounded ${
                isActive
                  ? 'bg-[#173D9E] text-white'
                  : 'bg-[#F5F7FA] text-[#566478]'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
