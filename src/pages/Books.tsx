import { Check, ExternalLink, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { BookCard } from '../components/BookCard';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import type { Book } from '../data/books';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createBookEnquiryURL } from '../utils/whatsapp';

export function Books() {
  usePageMeta({
    title: 'Educational Books',
    description:
      'Discover REBEL Spoken English books: REBEL Communication Guide, Mastering Personality and Soft Skills, and From Blank Mind to Brilliant Sentences.',
  });

  const books = contentService.getBooks();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#102D91] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#FFD900]">
            Institute Publications
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            Educational Books by REBEL Spoken English
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Focused guides written to strengthen everyday spoken communication,
            personality and soft skills, and fluent sentence construction.
          </p>
        </div>
      </section>

      {/* Books Grid */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="Three Featured Editions"
            title="Explore Our Learning Books"
            description="Inspect book details below or use Buy Now to open Amazon. Need the direct publisher product link? Message us on WhatsApp anytime."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelectDetails={(item) => setSelectedBook(item)}
              />
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="text-lg font-bold text-[#102D91]">
                Amazon Purchase Links & Bulk Orders
              </h2>
              <p className="text-sm text-[#4E5568] leading-relaxed">
                Direct Amazon product page URLs and original print cover assets will be
                updated as soon as finalized by the institute. Meanwhile, Buy Now opens
                Amazon India search, and our WhatsApp desk can share verified links or
                campus copy availability.
              </p>
            </div>
            <Button
              as="a"
              href={createBookEnquiryURL('REBEL Spoken English Book Collection')}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book Enquiry on WhatsApp</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Book Details Modal */}
      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-details-title"
          className="fixed inset-0 z-50 bg-[#101014]/60 flex items-center justify-center p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-white rounded-2xl border border-[#E2E6F0] max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="px-6 py-5 text-white flex items-start justify-between gap-4"
              style={{
                background: `linear-gradient(120deg, ${selectedBook.coverTheme.primary}, ${selectedBook.coverTheme.secondary})`,
              }}
            >
              <div>
                <p className="text-xs font-semibold text-[#FFD900]">
                  {selectedBook.coverTheme.editionLabel}
                </p>
                <h2
                  id="book-details-title"
                  className="text-xl sm:text-2xl font-bold mt-1"
                >
                  {selectedBook.title}
                </h2>
                <p className="text-xs text-white/85 mt-1">{selectedBook.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                aria-label="Close book details"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-white/85 hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <p className="text-sm sm:text-base text-[#4E5568] leading-relaxed">
                {selectedBook.fullDescription}
              </p>

              <div className="space-y-2.5 pt-3 border-t border-[#E2E6F0]">
                <h3 className="text-sm font-bold text-[#102D91]">
                  What You Will Learn
                </h3>
                <ul className="space-y-2">
                  {selectedBook.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#101014]"
                    >
                      <Check
                        className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#4E5568] pt-3 border-t border-[#E2E6F0]">
                {selectedBook.amazonUrlStatusNote}
              </p>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E6F0] bg-[#F8F9FC] flex flex-wrap items-center justify-end gap-3">
              <Button
                as="a"
                href={createBookEnquiryURL(selectedBook.title)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </Button>
              <Button
                as="a"
                href={selectedBook.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                <span>Buy Now on Amazon</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
