import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Button } from '../components/Button';
import { ContactForm } from '../components/ContactForm';
import { SectionHeading } from '../components/SectionHeading';
import { instituteInfo } from '../data/institute';
import { usePageMeta } from '../utils/usePageMeta';
import { createGeneralEnquiryURL, createWhatsAppURL } from '../utils/whatsapp';

export function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description:
      'Contact REBEL Spoken English via WhatsApp, phone, or our validated enquiry form. Request batch timings, campus directions, and course information.',
  });

  const locationEnquiryUrl = createWhatsAppURL(
    'Hello REBEL Spoken English, please share the verified campus address and Google Maps location pin.'
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-[#102D91] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#FFD900]">
            Admissions & Support
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            Contact REBEL Spoken English
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            WhatsApp is our primary enquiry channel. Call our brochure enquiry numbers,
            prepare a formatted WhatsApp message below, or connect on social media.
          </p>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Official contact cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 space-y-5">
              <h2 className="text-xl font-bold text-[#102D91]">
                Direct Contact Information
              </h2>

              {/* Phone Numbers */}
              <div className="space-y-3 pb-4 border-b border-[#E2E6F0]">
                <p className="text-xs font-semibold text-[#C00072]">
                  Phone Numbers (Brochure References)
                </p>
                {instituteInfo.phones.map((phone) => (
                  <div
                    key={phone.tel}
                    className="flex items-start gap-3 text-sm"
                  >
                    <Phone
                      className="w-4 h-4 text-[#102D91] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <a
                        href={`tel:${phone.tel}`}
                        className="font-mono-tabular font-bold text-[#101014] hover:text-[#102D91] transition-colors"
                      >
                        {phone.display}
                      </a>
                      <p className="text-xs text-[#4E5568]">{phone.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp */}
              <div className="space-y-3 pb-4 border-b border-[#E2E6F0]">
                <p className="text-xs font-semibold text-[#C00072]">
                  Primary Enquiry Channel
                </p>
                <p className="text-sm text-[#4E5568] leading-relaxed">
                  Message us on WhatsApp for course brochures, confirmed fees, demo
                  lecture links, and batch schedules.
                </p>
                <Button
                  as="a"
                  href={createGeneralEnquiryURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  className="w-full"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                </Button>
              </div>

              {/* Email & Address status */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-sm">
                  <Mail
                    className="w-4 h-4 text-[#102D91] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#101014]">Email Address</p>
                    <p className="text-xs text-[#4E5568] mt-0.5 leading-relaxed">
                      {instituteInfo.emailStatus}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <MapPin
                    className="w-4 h-4 text-[#102D91] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#101014]">
                      {instituteInfo.address.summary}
                    </p>
                    <p className="text-xs text-[#4E5568] mt-0.5 leading-relaxed">
                      {instituteInfo.address.verificationNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#102D91]">
                Official Social Channels
              </h2>
              <ul className="divide-y divide-[#E2E6F0]">
                {instituteInfo.socials.map((social) => (
                  <li
                    key={social.name}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#101014]">
                        {social.name}
                      </p>
                      <p className="text-xs text-[#4E5568]">{social.statusNote}</p>
                    </div>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#102D91] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Visit</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Validated Frontend-Only Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Location & Map Guidance Section */}
      <section className="py-14 bg-white border-t border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            kicker="Campus Location & Directions"
            title="Visit REBEL Spoken English"
            description="Because brochure references list multiple building descriptions, confirm the verified classroom landmark with our desk before travelling."
          />

          <div className="rounded-2xl border border-[#E2E6F0] bg-[#F8F9FC] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-xl bg-[#102D91] text-[#FFD900] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-[#102D91]">
                  Verified Google Maps Directions
                </h3>
                <p className="text-sm text-[#4E5568] leading-relaxed">
                  Open Google Maps search for REBEL Spoken English or request the exact
                  verified building pin directly on WhatsApp.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                as="a"
                href={instituteInfo.address.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                as="a"
                href={locationEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Request Exact Pin</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
