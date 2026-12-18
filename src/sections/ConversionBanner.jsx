import Button from '../components/Button';

export default function ConversionBanner() {
  return (
    <section
      aria-label="Explore LEO Logistics Solutions"
      className="relative bg-[#08152F] text-white overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute inset-0">
        <img
          src="/images/conversion-freight.jpg"
          alt="Modern freight corridor highway representing connected commercial transportation"
          width={1600}
          height={900}
          loading="lazy"
          className="w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#08152F] via-[#08152F]/90 to-[#10245C]/80"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Connected Route Vector Accent */}
      <div className="absolute inset-0 bg-route-grid-dark pointer-events-none opacity-60" aria-hidden="true" />
      <svg
        viewBox="0 0 1200 180"
        className="hidden lg:block absolute bottom-6 right-0 w-[620px] opacity-35 pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 20 140 L 220 90 L 420 110 L 660 40 L 980 70"
          stroke="#D2F34A"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <circle cx="220" cy="90" r="5" fill="#D2F34A" />
        <circle cx="420" cy="110" r="5" fill="#4069E8" />
        <circle cx="660" cy="40" r="6" fill="#D2F34A" />
      </svg>

      <div className="relative z-10 container-logistics">
        <div data-aos="fade-up" className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2.5 text-tech-meta uppercase text-[#D2F34A]">
            <span className="inline-block w-8 h-[2px] bg-[#D2F34A]" aria-hidden="true" />
            <span>NEXTRoute Transportation Showcase</span>
          </div>

          <h2 className="text-editorial-statement uppercase text-white">
            YOUR GOODS.
            <br />
            YOUR BUSINESS.
            <br />
            <span className="text-[#D2F34A]">OUR LOGISTICS PERSPECTIVE.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#BAC7DF] max-w-2xl leading-relaxed">
            Explore road freight, fleet solutions, warehousing and connected transportation
            concepts designed around the movement of modern businesses.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="#services" variant="primary" icon="arrow">
              Explore Freight Solutions
            </Button>
            <Button href="#network" variant="dark" icon="arrow">
              Discover Our Logistics Network
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
