import { ArrowRight, MessageCircle, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { FAQAccordion } from '../components/FAQAccordion';
import { faqCategories, type FAQCategory } from '../data/faqs';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createGeneralEnquiryURL } from '../utils/whatsapp';

export function Help() {
  usePageMeta({
    title: 'Help & FAQ',
    description:
      'Find clear answers about REBEL Spoken English courses, duration, fee references, online and offline classes, demo lectures, books, and WhatsApp enrollment.',
  });

  const allFaqs = contentService.getFaqs();
  const [selectedCategory, setSelectedCategory] = useState<'All' | FAQCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredFaqs = allFaqs.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#102D91] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#FFD900]">
            Help & Support Center
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Browse answers about our courses, duration, fee references, online and
            offline batches, demo lectures, books, and WhatsApp enquiry process.
          </p>
        </div>
      </section>

      {/* Search + Category Filter + Accordion */}
      <section className="py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <div className="relative">
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <Search
                className="w-5 h-5 text-[#4E5568] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. fees, duration, demo lectures, books)..."
                className="w-full rounded-xl border border-[#E2E6F0] bg-white pl-12 pr-4 py-3 text-sm text-[#101014] placeholder:text-[#4E5568]/70 focus:outline-none focus:border-[#102D91] focus:ring-2 focus:ring-[#102D91]/20"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter FAQs by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2E6F0] rounded-xl"
            >
              {faqCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#102D91] text-white'
                        : 'text-[#4E5568] hover:text-[#102D91] hover:bg-[#F3F5FB]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <FAQAccordion items={filteredFaqs} />

          {/* Still Have Questions Support Card */}
          <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#102D91]">
                Still Have a Question?
              </h2>
              <p className="text-sm text-[#4E5568] max-w-xl leading-relaxed">
                Reach out directly on WhatsApp or visit our Contact page for help with
                course selection, upcoming batches, or book links.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                as="a"
                href={createGeneralEnquiryURL()}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </Button>
              <Button as="link" to="/contact" variant="outline" size="sm">
                <span>Contact Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
