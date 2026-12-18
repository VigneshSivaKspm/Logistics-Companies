import { CheckCircle2, Info } from 'lucide-react';
import AccessibleModal from './AccessibleModal';
import Button from './Button';

export default function CaseStudyDetails({ study, isOpen, onClose }) {
  if (!study) return null;

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      title={study.title}
      subtitle={`${study.code} · ${study.industry} (Fictional Scenario)`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#E9EDF3] border border-[#D8E0EB]">
          <img
            src={study.image}
            alt={study.imageAlt}
            width={800}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] p-4">
            <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
              Illustrative Corridor
            </p>
            <p className="mt-1 font-semibold text-sm text-[#08152F]">
              {study.illustrativeCorridor}
            </p>
          </div>
          <div className="rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] p-4">
            <p className="text-[11px] font-mono-tech uppercase text-[#566478]">
              Industry Focus
            </p>
            <p className="mt-1 font-semibold text-sm text-[#08152F]">{study.industry}</p>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#08152F] mb-1.5">
            Fictional Business Challenge
          </h4>
          <p className="text-sm text-[#566478] leading-relaxed">{study.challenge}</p>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#08152F] mb-1.5">
            Logistics Concept
          </h4>
          <p className="text-sm text-[#202A38] leading-relaxed">{study.concept}</p>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#08152F] mb-2.5">
            Illustrative Scope
          </h4>
          <ul className="space-y-2">
            {study.scope.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#202A38]">
                <CheckCircle2 className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" strokeWidth={1.8} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start gap-2.5 rounded-lg bg-[#E8EEFF] border border-[#D8E0EB] p-3.5 text-xs text-[#10245C]">
          <Info className="w-4 h-4 text-[#173D9E] shrink-0 mt-0.5" />
          <span>
            Fictional logistics case studies — not completed customer shipments or verified
            operational results.
          </span>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" icon={null} onClick={onClose}>
            Close Scenario
          </Button>
        </div>
      </div>
    </AccessibleModal>
  );
}
