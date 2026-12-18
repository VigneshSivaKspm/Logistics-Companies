import { CheckCircle2, CircleDot, Clock } from 'lucide-react';
import { SHIPMENT_STAGES } from '../data/shipments';

export default function TrackingTimeline({ shipment }) {
  const { activeStageIndex, timelineNotes } = shipment;

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#08152F]">
          Conceptual Shipment Stages (Static Sample)
        </h4>
        <span className="font-mono-tech text-xs text-[#566478]">
          Stage {activeStageIndex + 1} of {SHIPMENT_STAGES.length}
        </span>
      </div>

      {/* Desktop horizontal / Mobile vertical accessible list */}
      <ol className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        {SHIPMENT_STAGES.map((stage, idx) => {
          const noteObj = timelineNotes[idx];
          const isCompleted =
            idx < activeStageIndex ||
            (idx === SHIPMENT_STAGES.length - 1 && activeStageIndex === SHIPMENT_STAGES.length - 1);
          const isCurrent =
            idx === activeStageIndex &&
            !(idx === SHIPMENT_STAGES.length - 1 && activeStageIndex === SHIPMENT_STAGES.length - 1);

          return (
            <li
              key={stage.id}
              className={`relative rounded-xl border p-4 transition-colors ${
                isCompleted
                  ? 'bg-[#F0F8D4]/55 border-[#27704B]/30'
                  : isCurrent
                    ? 'bg-[#E8EEFF] border-[#173D9E]'
                    : 'bg-[#F5F7FA] border-[#D8E0EB]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono-tech text-[11px] font-semibold text-[#566478]">
                  0{idx + 1}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded ${
                    isCompleted
                      ? 'bg-[#27704B] text-white'
                      : isCurrent
                        ? 'bg-[#173D9E] text-white'
                        : 'bg-white text-[#566478] border border-[#D8E0EB]'
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                      <span>Completed</span>
                    </>
                  ) : isCurrent ? (
                    <>
                      <CircleDot className="w-3 h-3 text-[#D2F34A]" strokeWidth={2} aria-hidden="true" />
                      <span>Sample Stage</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                      <span>Upcoming</span>
                    </>
                  )}
                </span>
              </div>

              <p className="font-display font-bold text-sm text-[#08152F] leading-snug">
                {stage.label}
              </p>
              <p className="mt-1.5 text-xs text-[#566478] leading-relaxed">
                {noteObj?.note}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
