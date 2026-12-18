export default function LogisticsTimeline({ stages }) {
  return (
    <div className="relative">
      {/* Desktop vertical spine */}
      <div
        className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#D8E0EB]"
        aria-hidden="true"
      />

      <ol className="space-y-8 lg:space-y-12">
        {stages.map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <li
              key={item.stage}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 50, 200)}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              {/* Centre connector node on desktop */}
              <div
                className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#08152F] border-2 border-[#D2F34A] text-[#D2F34A] font-mono-tech font-bold text-xs items-center justify-center shadow-sm"
                aria-hidden="true"
              >
                {item.stage}
              </div>

              {/* Text Column */}
              <div
                className={`lg:col-span-5 ${
                  isEven ? 'lg:order-1 lg:text-right' : 'lg:order-2 lg:col-start-8'
                }`}
              >
                <div className="rounded-xl bg-white border border-[#D8E0EB] p-6 shadow-2xs">
                  <div
                    className={`inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-[#173D9E] mb-2 ${
                      isEven ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    <span className="px-2 py-0.5 rounded bg-[#E8EEFF] font-bold">
                      STAGE {item.stage}
                    </span>
                    <span className="text-[#566478]">Structured Process</span>
                  </div>
                  <h3 className="text-supporting-heading text-[#08152F]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#566478] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Visual Column */}
              <div
                className={`lg:col-span-5 ${
                  isEven ? 'lg:order-2 lg:col-start-8' : 'lg:order-1'
                }`}
              >
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={720}
                    height={405}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
