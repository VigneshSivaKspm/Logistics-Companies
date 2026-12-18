import { useState } from 'react';
import { BarChart3, Layers } from 'lucide-react';
import DemoNotice from './DemoNotice';

export default function OperationsPreview({
  modules,
  summaryRows,
  totalCount,
}) {
  const [activeModuleId, setActiveModuleId] = useState(modules[0].id);
  const activeModule = modules.find((m) => m.id === activeModuleId) || modules[0];

  const computedSum = summaryRows.reduce((acc, row) => acc + row.count, 0);

  return (
    <div className="space-y-8">
      <DemoNotice
        variant="dark"
        text="Static logistics interface demonstration — fictional data only. No GPS devices, live fleet feeds, real inventory databases or dispatch actions are connected."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Module Selector & Preview */}
        <div className="lg:col-span-7 rounded-2xl bg-[#08152F] border border-[#4069E8]/35 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-4 h-4 text-[#D2F34A]" aria-hidden="true" />
            <h3 className="font-display font-bold text-base text-white">
              Demonstration Interface Modules
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Static Logistics Interface Modules"
            className="flex flex-wrap gap-2 pb-5 border-b border-[#4069E8]/25"
          >
            {modules.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-display font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#D2F34A] border-[#D2F34A] text-[#08152F]'
                      : 'bg-[#10245C] border-[#4069E8]/35 text-[#BAC7DF] hover:text-white hover:border-[#D2F34A]'
                  }`}
                >
                  {mod.label}
                </button>
              );
            })}
          </div>

          <div key={activeModule.id} className="mt-5 space-y-3 animate-panel-enter">
            <p className="text-xs font-mono-tech text-[#BAC7DF]">{activeModule.subtitle}</p>
            <div className="space-y-3">
              {activeModule.items.map((item) => (
                <div
                  key={item.code}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#10245C]/80 border border-[#4069E8]/30 px-4 py-3.5"
                >
                  <div>
                    <p className="font-mono-tech font-semibold text-sm text-white">
                      {item.code}
                    </p>
                    <p className="text-xs text-[#BAC7DF] mt-0.5">{item.detail}</p>
                  </div>
                  <span className="self-start sm:self-center px-2.5 py-1 rounded bg-[#08152F] border border-[#D2F34A]/40 text-[11px] font-mono-tech text-[#D2F34A]">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fictional Shipment Summary Table + Visual Bar Breakdown */}
        <div className="lg:col-span-5 rounded-2xl bg-[#08152F] border border-[#4069E8]/35 p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#D2F34A]" aria-hidden="true" />
              <h3 className="font-display font-bold text-base text-white">
                Fictional Shipment Summary
              </h3>
            </div>
            <span className="font-mono-tech text-xs text-[#D2F34A]">
              Total: {computedSum === totalCount ? totalCount : computedSum}
            </span>
          </div>

          <div className="space-y-4">
            {summaryRows.map((row) => {
              const pct = Math.round((row.count / totalCount) * 100);
              return (
                <div key={row.status}>
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                    <span className="text-white font-medium">{row.status}</span>
                    <span className="font-mono-tech text-[#BAC7DF]">
                      {row.count} <span className="text-[#BAC7DF]/60">({pct}%)</span>
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#10245C] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.colorClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-[#4069E8]/25 flex items-center justify-between text-sm">
            <span className="font-display font-bold text-white">
              Total Sample Consignments
            </span>
            <span className="font-mono-tech font-bold text-lg text-[#D2F34A]">
              {totalCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
