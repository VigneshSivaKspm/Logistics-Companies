import { ArrowRight } from 'lucide-react';

export default function CaseStudyCard({ study, onOpen }) {
  return (
    <article className="rounded-2xl bg-white border border-[#D8E0EB] overflow-hidden flex flex-col justify-between hover:border-[#173D9E] transition-colors">
      <div>
        <div className="aspect-[16/10] w-full bg-[#E9EDF3] overflow-hidden relative">
          <img
            src={study.image}
            alt={study.imageAlt}
            width={720}
            height={450}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#08152F]/90 text-[#D2F34A] font-mono-tech text-[11px]">
            {study.code} · {study.industry}
          </span>
        </div>

        <div className="p-6">
          <h3 className="font-display font-bold text-xl text-[#08152F] leading-snug">
            {study.title}
          </h3>
          <p className="mt-2 text-sm text-[#566478] leading-relaxed">
            {study.challenge}
          </p>
          <div className="mt-4 pt-4 border-t border-[#D8E0EB]">
            <p className="text-[11px] font-mono-tech uppercase text-[#173D9E] mb-1">
              Logistics Concept
            </p>
            <p className="text-sm text-[#202A38]">{study.concept}</p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <button
          type="button"
          onClick={() => onOpen(study)}
          className="btn-secondary-cobalt w-full justify-between"
        >
          <span>Explore Scenario Details</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
