import { CheckCircle2 } from 'lucide-react';
import ConnectedRoute from '../components/ConnectedRoute';
import SectionHeading from '../components/SectionHeading';

const CORE_VALUES = [
  'Reliability',
  'Professional responsibility',
  'Operational clarity',
  'Transparency',
  'Goods handling awareness',
  'Customer-focused communication',
  'Coordination',
  'Continuous improvement',
];

export default function About() {
  return (
    <section id="about" className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative */}
          <div data-aos="fade-up" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About LEO Logistics"
              title="Built Around Movement. Driven by Business Understanding."
            />

            <div className="pl-4 border-l-2 border-[#D2F34A] space-y-4 text-base text-[#202A38] leading-relaxed">
              <p>
                LEO Logistics is a demonstration logistics company brand built around transportation
                coordination, goods movement, warehousing and integrated supply chain communication.
              </p>
              <p className="text-[#566478]">
                Our concept brings together road freight, full truckload and part truckload
                transportation, warehouse support, distribution and industry-specific logistics
                solutions within one professionally organised transportation experience.
              </p>
              <p className="text-[#566478]">
                We believe meaningful logistics begins with understanding the goods, the
                destination, the transportation requirements and the business operations that depend
                on their movement.
              </p>
              <p className="text-[#566478]">
                From individual commercial shipments to integrated distribution concepts, LEO
                Logistics demonstrates how professional logistics companies can communicate their
                capabilities with clarity, confidence and operational understanding.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-white border border-[#D8E0EB] p-5">
                <p className="text-tech-meta uppercase text-[#173D9E] mb-1.5">Mission</p>
                <p className="text-sm text-[#202A38] leading-relaxed">
                  To demonstrate business-focused transportation and logistics solutions through
                  structured information, professional coordination and thoughtful supply chain
                  communication.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#D8E0EB] p-5">
                <p className="text-tech-meta uppercase text-[#173D9E] mb-1.5">Vision</p>
                <p className="text-sm text-[#202A38] leading-relaxed">
                  To represent a connected logistics experience where transportation, technology,
                  warehousing and business requirements work together.
                </p>
              </div>
            </div>
          </div>

          {/* Right Photography Composition */}
          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-6 space-y-5">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3]">
              <img
                src="/images/about-facility.jpg"
                alt="Large modern commercial logistics facility and container terminal"
                width={1200}
                height={750}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-6 aspect-[16/11] rounded-xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3]">
                <img
                  src="/images/fleet-32ft-container.jpg"
                  alt="Modern commercial freight vehicle representing structured road transport"
                  width={720}
                  height={495}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-6 rounded-xl bg-white border border-[#D8E0EB] p-5">
                <p className="text-tech-meta uppercase text-[#173D9E] mb-3">Core Values</p>
                <ul className="grid grid-cols-1 gap-1.5 text-xs sm:text-sm text-[#202A38]">
                  {CORE_VALUES.map((val) => (
                    <li key={val} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#173D9E] shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <ConnectedRoute variant="divider" />

        {/* Editorial Philosophy Statement */}
        <div data-aos="fade-up" className="max-w-5xl">
          <p className="text-tech-meta uppercase text-[#173D9E] mb-3">
            Corporate Philosophy
          </p>
          <blockquote className="text-editorial-statement text-[#08152F]">
            “Every shipment connects people, businesses and possibilities.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
