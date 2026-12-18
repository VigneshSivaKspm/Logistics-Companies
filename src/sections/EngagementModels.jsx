import { CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { ENGAGEMENT_MODELS } from '../data/engagementModels';

export default function EngagementModels() {
  return (
    <section
      id="engagement-models"
      className="section-spacing bg-white border-b border-[#D8E0EB]"
    >
      <div className="container-logistics space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Business Engagement Models"
            title="Transportation Solutions That Fit Business Requirements."
            description="Explore four conceptual engagement structures designed for occasional dispatches, recurring commercial corridors, allocated vehicles or integrated warehousing."
          />
          <Button href="#contact" variant="primary" icon="arrow" className="shrink-0">
            Explore a Business Logistics Plan
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ENGAGEMENT_MODELS.map((item, idx) => (
            <article
              key={item.model}
              data-aos="fade-up"
              data-aos-delay={idx * 50}
              className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between ${
                idx === 3
                  ? 'bg-[#08152F] border-[#08152F] text-white'
                  : 'bg-[#F5F7FA] border-[#D8E0EB] text-[#202A38]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`px-3 py-1 rounded text-xs font-mono-tech font-bold ${
                      idx === 3
                        ? 'bg-[#D2F34A] text-[#08152F]'
                        : 'bg-[#E8EEFF] text-[#173D9E]'
                    }`}
                  >
                    MODEL {item.model}
                  </span>
                  <span
                    className={`text-xs font-mono-tech ${
                      idx === 3 ? 'text-[#BAC7DF]' : 'text-[#566478]'
                    }`}
                  >
                    {item.cadence}
                  </span>
                </div>

                <h3
                  className={`text-service-heading ${
                    idx === 3 ? 'text-white' : 'text-[#08152F]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    idx === 3 ? 'text-[#BAC7DF]' : 'text-[#566478]'
                  }`}
                >
                  <strong className={idx === 3 ? 'text-white' : 'text-[#08152F]'}>
                    Suitable for:{' '}
                  </strong>
                  {item.suitableFor}
                </p>

                <div
                  className={`mt-6 pt-5 border-t ${
                    idx === 3 ? 'border-[#4069E8]/30' : 'border-[#D8E0EB]'
                  }`}
                >
                  <p
                    className={`text-xs font-mono-tech uppercase mb-3 ${
                      idx === 3 ? 'text-[#D2F34A]' : 'text-[#173D9E]'
                    }`}
                  >
                    Illustrative Scope
                  </p>
                  <ul className="space-y-2">
                    {item.scope.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            idx === 3 ? 'text-[#D2F34A]' : 'text-[#173D9E]'
                          }`}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs sm:text-sm text-[#566478]">
          Demonstration overview only — no fixed freight rates, contractual commitments, vehicle
          availability guarantees or payment terms are implied.
        </p>
      </div>
    </section>
  );
}
