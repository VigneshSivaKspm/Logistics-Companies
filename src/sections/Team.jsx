import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import { TEAM_PROFILES } from '../data/team';

export default function Team() {
  return (
    <section id="team" className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Operational Roles"
            title="The People Behind Every Connected Journey."
            description="Illustrative functional roles representing the coordination across freight operations, fleet selection, warehousing, distribution and customer communication."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice
              text="Fictional demonstration logistics team profiles. Roles and illustrations represent conceptual responsibilities, not actual employees or verified credentials."
              variant="light"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_PROFILES.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 3) * 60, 150)}
              className="rounded-2xl bg-white border border-[#D8E0EB] p-6 flex flex-col justify-between hover:border-[#173D9E] transition-colors"
            >
              <div>
                {/* Illustrative Geometric Portrait Avatar (Avoids misrepresenting stock photos as real employees) */}
                <div className="flex items-center gap-4 pb-5 border-b border-[#D8E0EB]">
                  <div
                    role="img"
                    aria-label={`Illustrative portrait emblem for fictional profile ${member.name}`}
                    className="w-16 h-16 rounded-xl bg-[#08152F] border border-[#4069E8]/40 flex items-center justify-center shrink-0 relative overflow-hidden"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" aria-hidden="true">
                      <rect width="64" height="64" fill="#08152F" />
                      <circle cx="32" cy="23" r="10" fill="#173D9E" stroke="#4069E8" strokeWidth="1.5" />
                      <path
                        d="M14 56 C14 43, 50 43, 50 56"
                        fill="#10245C"
                        stroke="#D2F34A"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span className="absolute bottom-1 right-1.5 font-mono-tech text-[10px] font-bold text-[#D2F34A]">
                      {member.initials}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono-tech uppercase text-[#173D9E] block">
                      Fictional Profile
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#08152F]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#566478]">{member.role}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#202A38] leading-relaxed">
                  {member.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#D8E0EB] flex items-center justify-between text-xs">
                <span className="text-[#566478]">Conceptual Focus</span>
                <span className="font-mono-tech font-semibold text-[#173D9E]">
                  {member.focusArea}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
