import { BookOpen, ExternalLink, MessageCircle } from 'lucide-react';
import type { Book } from '../data/books';
import { createBookEnquiryURL } from '../utils/whatsapp';
import { Button } from './Button';

interface BookCardProps {
  book: Book;
  onSelectDetails?: (book: Book) => void;
}

export function BookCard({ book, onSelectDetails }: BookCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-[#E2E6F0] flex flex-col justify-between overflow-hidden transition-colors duration-150 hover:border-[#102D91]/40">
      <div>
        {/* Editorial Book Jacket Representation (ready for client cover image asset) */}
        <div className="p-6 bg-[#F3F5FB] flex items-center justify-center border-b border-[#E2E6F0]">
          <div
            className="w-full max-w-[230px] aspect-[3/4] rounded-lg shadow-md overflow-hidden flex flex-col justify-between p-5 text-white relative"
            style={{
              background: `linear-gradient(155deg, ${book.coverTheme.primary}, ${book.coverTheme.secondary})`,
            }}
            role="img"
            aria-label={`Book cover for ${book.title}`}
          >
            {/* Subtle book spine crease */}
            <div
              className="absolute inset-y-0 left-0 w-3 bg-black/20 border-r border-white/15"
              aria-hidden="true"
            />
            <div className="pl-2.5 flex items-center justify-between gap-2 text-[11px] font-medium text-white/80">
              <span>{book.coverTheme.editionLabel}</span>
            </div>

            <div className="pl-2.5 my-auto py-4">
              <div
                className="w-8 h-1 rounded-full mb-3"
                style={{ backgroundColor: book.coverTheme.accent }}
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-extrabold leading-snug text-white">
                {book.title}
              </h3>
              <p className="text-xs text-white/80 mt-2 leading-relaxed">
                {book.subtitle}
              </p>
            </div>

            <div className="pl-2.5 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-white/90">
              <span className="font-semibold">REBEL Spoken English</span>
              <BookOpen className="w-3.5 h-3.5 text-[#FFD900]" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Book metadata & summary */}
        <div className="p-6 space-y-3">
          <p className="text-xs text-[#4E5568]">
            {book.focusArea} <span aria-hidden="true">·</span> {book.author}
          </p>
          <h3 className="text-xl font-bold text-[#102D91] leading-snug">
            {book.title}
          </h3>
          <p className="text-sm text-[#4E5568] leading-relaxed">
            {book.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            as="a"
            href={book.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="flex-1"
          >
            <span>Buy Now</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </Button>
          {onSelectDetails && (
            <Button
              type="button"
              onClick={() => onSelectDetails(book)}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              <span>Book Details</span>
            </Button>
          )}
        </div>
        <a
          href={createBookEnquiryURL(book.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 w-full py-2 text-xs font-medium text-[#102D91] hover:underline"
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Request direct Amazon link on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
