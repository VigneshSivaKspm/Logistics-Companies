import { CheckCircle2 } from 'lucide-react';
import DemoNotice from '../components/DemoNotice';
import { DEMO_STATISTICS, SUPPORTING_CAPABILITIES } from '../data/statistics';

export default function Statistics() {
  return (
    <section
      id="statistics"
      className="section-spacing bg-[#08152F] text-white relative overflow-hidden bg-route-grid-dark"
    >
      <div className="container-logistics space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 text-tech-meta uppercase text-[#D2F34A] mb-3">
              <span className="inline-block w-6 h-[2px] bg-[#D2F34A]" aria-hidden="true" />
              <span>Scale &amp; Capabilities Benchmark</span>
            </div>
            <h2 className="text-section-heading text-white max-w-2xl">
              Business Capabilities and Demonstration Statistics
            </h2>
          </div>

          <div className="lg:max-w-md w-full">
            <DemoNotice
              variant="dark"
              text="Fictional logistics business statistics — created for website demonstration. Values do not represent verified operational metrics."
            />
          </div>
        </div>

        {/* 6 Large Industrial Stat Blocks with Technical Separators */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-[#4069E8]/30 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:grid-flow-row bg-[#10245C]/45"
        >
          {DEMO_STATISTICS.map((stat, idx) => (
            <div
              key={stat.id}
              className={`p-7 sm:p-8 border-[#4069E8]/25 ${
                idx >= 3 ? 'lg:border-t' : ''
              } ${idx % 3 !== 0 ? 'lg:border-l' : ''} ${
                idx % 2 !== 0 ? 'sm:border-l lg:border-l-0' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''}`}
            >
              <span className="text-tech-meta uppercase text-[#BAC7DF] block mb-2">
                {stat.indicator}
              </span>
              <p className="text-stat-value text-[#D2F34A]">{stat.value}</p>
              <p className="mt-2 text-xs font-mono-tech text-[#BAC7DF]/80">{stat.note}</p>
            </div>
          ))}
        </div>

        {/* Supporting Capabilities */}
        <div className="rounded-xl bg-[#10245C]/70 border border-[#4069E8]/30 p-6 sm:p-8">
          <p className="text-tech-meta uppercase text-[#D2F34A] mb-4">
            Supporting Operational Concepts
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-white/90">
            {SUPPORTING_CAPABILITIES.map((cap) => (
              <li key={cap} className="flex items-start gap-2">
                <CheckCircle2
                  className="w-4 h-4 text-[#D2F34A] shrink-0 mt-0.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
