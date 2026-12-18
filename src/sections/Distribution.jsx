import { Building2, ClipboardCheck, Info, Network, Route, ShoppingCart, Truck } from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { DISTRIBUTION_SERVICES, LAST_MILE_STAGES } from '../data/distributionServices';

const ICON_MAP = {
  Route,
  Building2,
  Network,
  ShoppingCart,
  Truck,
  ClipboardCheck,
};

export default function Distribution() {
  return (
    <section
      id="distribution"
      className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]"
    >
      <div className="container-logistics space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div data-aos="fade-up" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Distribution & Last-Mile Delivery"
              title="Connecting Distribution Networks to Their Final Destinations."
              description="Explore structured distribution workflows bridging regional hubs, retail establishments, commercial branches and final-mile delivery vehicles."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DISTRIBUTION_SERVICES.map((service) => {
                const Icon = ICON_MAP[service.icon] || Truck;
                return (
                  <div
                    key={service.id}
                    className="rounded-xl bg-white border border-[#D8E0EB] p-4 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-md bg-[#E8EEFF] text-[#173D9E] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-[#08152F]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#566478] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="#contact" variant="primary" icon="arrow">
                Explore Distribution Solutions
              </Button>
            </div>
          </div>

          {/* Editorial Dual Photography */}
          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-6 space-y-4">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3]">
              <img
                src="/images/distribution-hub.jpg"
                alt="Modern distribution centre loading bays with commercial vehicles aligned for dispatch"
                width={1200}
                height={750}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3]">
                <img
                  src="/images/service-last-mile.jpg"
                  alt="Light commercial delivery vehicle suited for urban last-mile distribution"
                  width={640}
                  height={400}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl bg-[#08152F] text-white p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono-tech uppercase text-[#D2F34A]">
                    Delivery Integrity Notice
                  </span>
                  <p className="mt-2 text-xs text-[#BAC7DF] leading-relaxed">
                    Static demonstration information only. No guaranteed same-day delivery, fixed
                    arrival windows or live proof-of-delivery tracking are claimed.
                  </p>
                </div>
                <span className="mt-3 text-[11px] font-mono-tech text-[#BAC7DF]/80">
                  Static Conceptual Flow
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Last-Mile Journey Illustration */}
        <div
          data-aos="fade-up"
          className="rounded-2xl bg-white border border-[#D8E0EB] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-tech-meta uppercase text-[#173D9E]">
                Last-Mile Journey Illustration
              </span>
              <h3 className="text-supporting-heading text-[#08152F] mt-0.5">
                Five Conceptual Stages of Local Distribution
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#566478]">
              <Info className="w-3.5 h-3.5 text-[#173D9E]" aria-hidden="true" />
              Illustrative workflow sequence
            </span>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LAST_MILE_STAGES.map((stage) => (
              <li
                key={stage.step}
                className="rounded-xl bg-[#F5F7FA] border border-[#D8E0EB] p-4"
              >
                <span className="font-mono-tech text-xs font-bold text-[#173D9E]">
                  STEP {stage.step}
                </span>
                <p className="mt-1.5 font-display font-bold text-sm text-[#08152F]">
                  {stage.label}
                </p>
                <p className="mt-1 text-xs text-[#566478]">{stage.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
