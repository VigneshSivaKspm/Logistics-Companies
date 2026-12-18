import {
  Building2,
  ClipboardCheck,
  Compass,
  Container,
  Layers,
  Route,
  ScanBarcode,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const DIFFERENTIATORS = [
  {
    code: '01',
    title: 'Business-Focused Logistics',
    description:
      "Understand the transportation requirement in the context of the customer's business operations.",
    icon: Building2,
  },
  {
    code: '02',
    title: 'Diverse Vehicle Categories',
    description:
      'Present different vehicle configurations for different cargo requirements.',
    icon: Container,
  },
  {
    code: '03',
    title: 'Freight Flexibility',
    description:
      'Explore full truckload, part truckload and distribution service concepts.',
    icon: Route,
  },
  {
    code: '04',
    title: 'Integrated Service Presentation',
    description:
      'Connect transportation, warehousing and distribution information.',
    icon: Layers,
  },
  {
    code: '05',
    title: 'Structured Shipment Communication',
    description:
      'Demonstrate clear shipment information and professional reporting concepts.',
    icon: ScanBarcode,
  },
  {
    code: '06',
    title: 'Industry-Specific Understanding',
    description:
      'Recognise the differences between different cargo categories and business sectors.',
    icon: Compass,
  },
  {
    code: '07',
    title: 'Responsible Handling Awareness',
    description:
      'Emphasise suitable vehicle selection, cargo preparation and professional coordination.',
    icon: ShieldCheck,
  },
  {
    code: '08',
    title: 'Long-Term Logistics Perspective',
    description:
      'Present transportation solutions around recurring operational requirements.',
    icon: ClipboardCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Editorial Left Column + Freight Photography */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <SectionHeading
              eyebrow="Why Choose LEO Logistics"
              title="More Than Transport. A Connected Logistics Perspective."
              description="Eight core pillars defining how a modern transportation brand communicates reliability, operational clarity and long-term partnership."
            />

            <div className="aspect-[16/11] rounded-2xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3]">
              <img
                src="/images/service-road-freight.jpg"
                alt="Commercial freight truck travelling along an expressway corridor"
                width={800}
                height={550}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Asymmetric Editorial Numbered List (Avoids 8 identical cards) */}
          <div className="lg:col-span-7 divide-y divide-[#D8E0EB] border-t border-b border-[#D8E0EB]">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 35, 180)}
                  className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 group"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono-tech font-bold text-lg text-[#173D9E] w-8">
                      {item.code}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-[#D8E0EB] text-[#08152F] flex items-center justify-center group-hover:bg-[#08152F] group-hover:text-[#D2F34A] transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-supporting-heading text-[#08152F]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#566478] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
