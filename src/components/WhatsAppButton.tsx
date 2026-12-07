import { MessageCircle } from 'lucide-react';
import { createGeneralEnquiryURL } from '../utils/whatsapp';

export function WhatsAppButton() {
  return (
    <a
      href={createGeneralEnquiryURL()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp with REBEL Spoken English"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] text-white px-4 py-3 min-h-[48px] shadow-lg hover:bg-[#166534] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD900]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
