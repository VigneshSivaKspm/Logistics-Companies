import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS_DATA } from '../data/testimonials';

export default function Testimonials() {
  const featured = TESTIMONIALS_DATA.find((t) => t.featured) || TESTIMONIALS_DATA[0];
  const supporting = TESTIMONIALS_DATA.filter((t) => t.id !== featured.id);

  return (
    <section id="testimonials" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Demonstration Feedback"
            title="Business Relationships Built Around Movement."
            description="Illustrative business perspectives highlighting how structured freight comparisons, vehicle information and tracking previews support planning."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice
              text="Fictional demonstration testimonials — not verified customer reviews."
              variant="light"
            />
          </div>
        </div>

        {/* 1 Prominent Quotation + 3 Supporting Quotations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <blockquote
            data-aos="fade-up"
            className="lg:col-span-6 rounded-2xl bg-[#08152F] text-white p-8 sm:p-10 flex flex-col justify-between border border-[#10245C]"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded bg-[#D2F34A] text-[#08152F] font-mono-tech text-[11px] font-bold uppercase mb-6">
                Sample Perspective 01
              </span>
              <p className="font-display font-bold text-2xl sm:text-3xl leading-snug text-white">
                “{featured.quote}”
              </p>
            </div>
            <footer className="mt-8 pt-6 border-t border-[#4069E8]/30">
              <p className="font-display font-bold text-base text-[#D2F34A]">
                — {featured.author}
              </p>
              <p className="text-xs text-[#BAC7DF] mt-0.5">{featured.role}</p>
            </footer>
          </blockquote>

          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {supporting.map((item, idx) => (
              <blockquote
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 50}
                className="rounded-xl bg-[#F5F7FA] border border-[#D8E0EB] p-6 flex flex-col justify-between"
              >
                <p className="text-base font-medium text-[#202A38] leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="mt-4 pt-3 border-t border-[#D8E0EB] flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#08152F]">
                    — {item.author}
                  </span>
                  <span className="text-xs font-mono-tech text-[#566478]">{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
