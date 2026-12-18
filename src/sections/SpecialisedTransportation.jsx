import { Clock, Container, Factory, Shield, ShieldCheck, Snowflake } from 'lucide-react';
import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import { SPECIALISED_CARGO, SPECIALISED_SAFETY_NOTE } from '../data/specialisedCargo';

const ICON_MAP = {
  Factory,
  Snowflake,
  ShieldCheck,
  Container,
  Shield,
  Clock,
};

export default function SpecialisedTransportation() {
  return (
    <section
      id="specialised"
      className="section-spacing bg-[#E9EDF3] border-b border-[#D8E0EB]"
    >
      <div className="container-logistics space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Specialised Transportation Concepts"
              title="Some Cargo Requires More Than Standard Transportation."
              description="Explore introductory logistics concepts for cargo categories requiring tailored vehicle matching, environmental awareness or structured handling."
            />
          </div>
          <div className="lg:col-span-5">
            <DemoNotice text={SPECIALISED_SAFETY_NOTE} variant="light" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALISED_CARGO.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Container;
            return (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 60, 150)}
                className="rounded-2xl bg-white border border-[#D8E0EB] p-6 sm:p-7 flex flex-col justify-between hover:border-[#173D9E] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-[#08152F] text-[#D2F34A] flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech text-[11px] uppercase text-[#566478]">
                      Specialised Concept
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#08152F]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#566478] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D8E0EB]">
                  <span className="inline-block text-xs font-mono-tech text-[#173D9E]">
                    {item.consideration}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
