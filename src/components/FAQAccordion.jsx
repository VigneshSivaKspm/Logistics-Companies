import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  return (
    <div className="divide-y divide-[#D8E0EB] rounded-2xl bg-white border border-[#D8E0EB] overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                id={`faq-question-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-[#F5F7FA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#173D9E]"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono-tech text-xs font-semibold text-[#173D9E]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display font-bold text-base sm:text-lg text-[#08152F]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#173D9E] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-answer-${item.id}`}
              role="region"
              aria-labelledby={`faq-question-${item.id}`}
              hidden={!isOpen}
              className="px-5 sm:px-7 pb-6 pt-1 pl-12 sm:pl-14 text-sm sm:text-base text-[#566478] leading-relaxed"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
