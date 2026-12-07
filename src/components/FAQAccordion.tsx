import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { FAQItem } from '../data/faqs';

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E6F0] p-8 text-center">
        <p className="text-sm text-[#4E5568]">
          No frequently asked questions match the selected category.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-[#E2E6F0] bg-white rounded-2xl border border-[#E2E6F0] overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8F9FC] transition-colors cursor-pointer"
              >
                <div>
                  <span className="block text-xs font-medium text-[#C00072] mb-1">
                    {item.category}
                  </span>
                  <span className="text-base font-semibold text-[#101014]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#102D91] shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#4E5568] leading-relaxed"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
