import { useState } from 'react';
import { Eye } from 'lucide-react';
import DemoNotice from '../components/DemoNotice';
import GalleryLightbox from '../components/GalleryLightbox';
import SectionHeading from '../components/SectionHeading';
import { GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  const panoramic = GALLERY_ITEMS[0];
  const restItems = GALLERY_ITEMS.slice(1);

  return (
    <section id="gallery" className="section-spacing bg-white border-b border-[#D8E0EB]">
      <div className="container-logistics space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Visual Showcase"
            title="Logistics in Motion."
            description="Explore transportation environments, commercial vehicle categories, warehouse interiors, distribution hubs and coordination scenes."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice
              text="Illustrative logistics and transportation photography — stock and demonstration scenes, not actual LEO Logistics vehicles or facilities."
              variant="light"
            />
          </div>
        </div>

        {/* Panoramic Lead Image */}
        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          data-aos="fade-up"
          className="group relative block w-full aspect-[16/7] min-h-[240px] rounded-2xl overflow-hidden border border-[#D8E0EB] bg-[#08152F] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#173D9E]"
        >
          <img
            src={panoramic.image}
            alt={panoramic.alt}
            width={1600}
            height={700}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08152F]/85 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
            <div>
              <span className="font-mono-tech text-xs uppercase text-[#D2F34A]">
                {panoramic.category}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl mt-0.5">
                {panoramic.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/15 backdrop-blur-xs text-xs font-semibold">
              <Eye className="w-4 h-4 text-[#D2F34A]" aria-hidden="true" />
              <span>Open Lightbox</span>
            </span>
          </div>
        </button>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {restItems.map((item, idx) => {
            const actualIndex = idx + 1;
            const isWide = item.layout === 'landscape' && idx % 5 === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(actualIndex)}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 45, 160)}
                className={`group relative rounded-xl overflow-hidden border border-[#D8E0EB] bg-[#E9EDF3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#173D9E] ${
                  isWide ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08152F]/85 via-[#08152F]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <span className="font-mono-tech text-[10px] uppercase text-[#D2F34A] block">
                    {item.category}
                  </span>
                  <span className="font-display font-bold text-sm leading-snug line-clamp-2 mt-0.5 block">
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
