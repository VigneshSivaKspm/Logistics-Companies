import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08152F]/92 backdrop-blur-sm p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery viewer: ${currentItem.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl rounded-2xl bg-[#08152F] border border-[#4069E8]/35 overflow-hidden shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#4069E8]/25 text-white">
          <div className="min-w-0">
            <p className="text-[11px] font-mono-tech uppercase text-[#D2F34A]">
              {currentItem.category} · {activeIndex + 1} / {items.length}
            </p>
            <h3 className="font-display font-bold text-base sm:text-lg truncate">
              {currentItem.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#4069E8]/40 text-white hover:border-[#D2F34A] hover:text-[#D2F34A] focus-visible:outline-2 focus-visible:outline-[#D2F34A] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative bg-black flex items-center justify-center max-h-[68vh]">
          <img
            src={currentItem.image}
            alt={currentItem.alt}
            className="max-h-[68vh] w-auto object-contain"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#08152F]/85 border border-[#4069E8]/45 text-white hover:border-[#D2F34A] hover:text-[#D2F34A] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D2F34A]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#08152F]/85 border border-[#4069E8]/45 text-white hover:border-[#D2F34A] hover:text-[#D2F34A] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D2F34A]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Caption Footer */}
        <div className="px-5 py-3 bg-[#10245C] text-xs text-[#BAC7DF] flex flex-wrap items-center justify-between gap-2">
          <span>{currentItem.alt}</span>
          <span className="font-mono-tech text-[#D2F34A]">
            Illustrative logistics and transportation photography
          </span>
        </div>
      </div>
    </div>
  );
}
