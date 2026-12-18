import { CheckCircle2, Info } from 'lucide-react';
import Button from './Button';

export default function FreightComparison({ data }) {
  return (
    <div className="space-y-10">
      {/* Two Large Contrasting Editorial Compositions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* FTL Editorial Panel — Deep Transit Blue */}
        <article className="rounded-2xl bg-[#10245C] text-white p-7 sm:p-10 flex flex-col justify-between border border-[#4069E8]/30">
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="px-3 py-1 rounded bg-[#D2F34A] text-[#08152F] font-mono-tech font-bold text-xs uppercase">
                Dedicated Capacity Concept
              </span>
              <span className="font-mono-tech text-sm text-[#BAC7DF]">MODEL 01</span>
            </div>

            <h3 className="text-service-heading text-white">{data.ftl.title}</h3>
            <p className="mt-3 text-base text-[#BAC7DF] leading-relaxed">
              {data.ftl.description}
            </p>

            <div className="mt-7 pt-6 border-t border-[#4069E8]/30">
              <p className="text-xs font-mono-tech uppercase text-[#D2F34A] mb-3">
                Illustrative Considerations
              </p>
              <ul className="space-y-2.5">
                {data.ftl.considerations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/95">
                    <CheckCircle2
                      className="w-4 h-4 text-[#D2F34A] shrink-0 mt-0.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#4069E8]/25 text-xs font-mono-tech text-[#BAC7DF]">
            Dedicated vehicle allocation assessment
          </div>
        </article>

        {/* PTL Editorial Panel — Pure White with Cobalt Contrast */}
        <article className="rounded-2xl bg-white text-[#202A38] p-7 sm:p-10 flex flex-col justify-between border border-[#D8E0EB] shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="px-3 py-1 rounded bg-[#E8EEFF] text-[#173D9E] font-mono-tech font-bold text-xs uppercase">
                Consolidated Capacity Concept
              </span>
              <span className="font-mono-tech text-sm text-[#566478]">MODEL 02</span>
            </div>

            <h3 className="text-service-heading text-[#08152F]">{data.ptl.title}</h3>
            <p className="mt-3 text-base text-[#566478] leading-relaxed">
              {data.ptl.description}
            </p>

            <div className="mt-7 pt-6 border-t border-[#D8E0EB]">
              <p className="text-xs font-mono-tech uppercase text-[#173D9E] mb-3">
                Illustrative Considerations
              </p>
              <ul className="space-y-2.5">
                {data.ptl.considerations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#202A38]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#D8E0EB] text-xs font-mono-tech text-[#566478]">
            Shared cargo space &amp; hub consolidation assessment
          </div>
        </article>
      </div>

      {/* Demonstration Comparison Matrix */}
      <div className="rounded-2xl bg-white border border-[#D8E0EB] overflow-hidden">
        <div className="px-6 py-4 bg-[#F5F7FA] border-b border-[#D8E0EB] flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display font-bold text-base text-[#08152F]">
            Demonstration Comparison Overview
          </h4>
          <span className="text-xs font-mono-tech text-[#566478]">
            Static Conceptual Reference
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#D8E0EB] bg-white text-xs font-mono-tech uppercase text-[#566478]">
                <th className="py-3.5 px-6 font-semibold">Consideration</th>
                <th className="py-3.5 px-6 font-semibold text-[#173D9E]">Full Truckload (FTL)</th>
                <th className="py-3.5 px-6 font-semibold text-[#08152F]">Part Truckload (PTL)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0EB] text-sm">
              {data.rows.map((row) => (
                <tr key={row.consideration} className="hover:bg-[#F5F7FA]/70 transition-colors">
                  <td className="py-4 px-6 font-display font-semibold text-[#08152F]">
                    {row.consideration}
                  </td>
                  <td className="py-4 px-6 text-[#202A38]">{row.ftl}</td>
                  <td className="py-4 px-6 text-[#566478]">{row.ptl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-[#E8EEFF]/70 border-t border-[#D8E0EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="flex items-start gap-2 text-xs sm:text-sm text-[#10245C]">
            <Info className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{data.disclaimer}</span>
          </p>
          <Button href="#contact" variant="primary" icon="arrow" className="shrink-0">
            Compare Freight Options
          </Button>
        </div>
      </div>
    </div>
  );
}
