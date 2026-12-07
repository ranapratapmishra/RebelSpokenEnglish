import { ArrowLeft, BookOpen, MessageCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { usePageMeta } from '../utils/usePageMeta';
import { createGeneralEnquiryURL } from '../utils/whatsapp';

export function NotFound() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on REBEL Spoken English.',
  });

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="font-mono-tabular text-sm font-semibold text-[#C00072]">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102D91]">
          We couldn’t find that page.
        </h1>
        <p className="text-base text-[#4E5568] leading-relaxed">
          The link you followed may be outdated or misspelled. You can return to the
          REBEL Spoken English homepage, explore our courses, or message us directly on
          WhatsApp.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button as="link" to="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button as="link" to="/courses" variant="outline" size="md">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Explore Courses</span>
          </Button>
          <Button
            as="a"
            href={createGeneralEnquiryURL()}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            size="md"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
