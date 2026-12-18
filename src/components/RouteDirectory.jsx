import { ArrowRight } from 'lucide-react';

export default function RouteDirectory({ routes, activeRegionId }) {
  const visibleRoutes =
    activeRegionId === 'all'
      ? routes
      : routes.filter((r) => r.regionId === activeRegionId);

  const displayList = visibleRoutes.length > 0 ? visibleRoutes : routes;

  return (
    <div className="rounded-xl bg-[#08152F]/80 border border-[#4069E8]/35 overflow-hidden">
      <div className="px-5 py-4 border-b border-[#4069E8]/25 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display font-bold text-base text-white">
          Illustrative Route Directory
        </h3>
        <span className="text-[11px] font-mono-tech text-[#D2F34A]">
          Fictional Service Examples
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#4069E8]/20 text-[11px] font-mono-tech uppercase text-[#BAC7DF]">
              <th className="py-3 px-5">Example Origin</th>
              <th className="py-3 px-5">Example Destination</th>
              <th className="py-3 px-5">Reference Service Category</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#4069E8]/15 text-sm">
            {displayList.map((route) => (
              <tr key={route.id} className="hover:bg-[#10245C]/60 transition-colors">
                <td className="py-3.5 px-5 font-semibold text-white">
                  {route.origin}
                </td>
                <td className="py-3.5 px-5 text-white">
                  <span className="inline-flex items-center gap-2">
                    <ArrowRight className="w-3.5 h-3.5 text-[#D2F34A]" aria-hidden="true" />
                    <span>{route.destination}</span>
                  </span>
                </td>
                <td className="py-3.5 px-5">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#10245C] border border-[#4069E8]/35 text-xs font-mono-tech text-[#BAC7DF]">
                    {route.serviceCategory}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
