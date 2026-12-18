import { Container, Network, Truck, Warehouse } from 'lucide-react';
import Button from '../components/Button';
import ConnectedRoute from '../components/ConnectedRoute';
import { HERO_CAPABILITIES, HERO_ROUTE_NODES } from '../data/capabilities';

const ICON_MAP = {
  Truck,
  Container,
  Warehouse,
  Network,
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#08152F] text-white overflow-hidden"
    >
      {/* Background Cinematic Highway & Freight Truck Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-freight.jpg"
          alt="Modern commercial heavy freight container truck travelling safely along a clean Indian expressway with a logistics facility in the background"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="w-full h-full object-cover object-center lg:object-[65%_center]"
        />
        {/* Controlled Navy Overlay preserving vehicle visibility on the right/centre while guaranteeing text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#08152F]/95 via-[#08152F]/78 to-[#08152F]/40 lg:to-[#08152F]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#08152F] via-transparent to-[#08152F]/45"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Connected-Route Technical Grid Accent */}
      <div
        className="absolute inset-0 bg-route-grid-dark pointer-events-none opacity-65"
        aria-hidden="true"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 container-logistics pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Editorial Typographic Composition */}
          <div className="lg:col-span-7 space-y-6">
            <div
              data-aos="fade-up"
              className="inline-flex items-center gap-3 rounded-md bg-[#10245C]/90 border border-[#4069E8]/45 px-3.5 py-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#D2F34A]" aria-hidden="true" />
              <span className="text-tech-meta uppercase text-[#D2F34A]">
                NEXTRoute — Integrated Logistics Demonstration
              </span>
            </div>

            <h1
              data-aos="fade-up"
              data-aos-delay="80"
              className="text-hero-headline uppercase tracking-tight text-white"
            >
              MOVING GOODS.
              <br />
              CONNECTING
              <br />
              <span className="text-[#D2F34A]">POSSIBILITIES.</span>
            </h1>

            <div
              data-aos="fade-up"
              data-aos-delay="140"
              className="pl-4 border-l-2 border-[#D2F34A] max-w-2xl"
            >
              <p className="text-base sm:text-lg text-[#BAC7DF] leading-relaxed">
                From road freight and industrial transportation to warehousing, distribution and
                integrated supply chain solutions, LEO Logistics demonstrates a connected
                transportation experience built around the movement of modern businesses.
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Button href="#services" variant="primary" icon="arrow">
                Explore Logistics Services
              </Button>
              <Button href="#fleet" variant="dark" icon="arrow">
                Discover Our Fleet
              </Button>
            </div>
          </div>

          {/* Right Conceptual Route Illustration */}
          <div
            data-aos="fade-up"
            data-aos-delay="240"
            className="lg:col-span-5"
          >
            <ConnectedRoute nodes={HERO_ROUTE_NODES} variant="hero" />
          </div>
        </div>

        {/* Hero Bottom Capability Strip */}
        <div
          data-aos="fade-up"
          data-aos-delay="280"
          className="mt-12 lg:mt-16 rounded-xl bg-[#08152F]/90 backdrop-blur-md border border-[#4069E8]/35 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#4069E8]/25"
        >
          {HERO_CAPABILITIES.map((cap) => {
            const Icon = ICON_MAP[cap.icon] || Truck;
            return (
              <div key={cap.id} className="p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#10245C] border border-[#4069E8]/40 flex items-center justify-center shrink-0 text-[#D2F34A]">
                  <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-white">
                    {cap.title}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#BAC7DF]">
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
