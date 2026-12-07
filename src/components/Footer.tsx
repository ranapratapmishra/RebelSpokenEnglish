import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { instituteInfo } from '../data/institute';
import { createGeneralEnquiryURL } from '../utils/whatsapp';
import { BrandMark } from './BrandMark';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Live Classes', to: '/live-classes' },
  { label: 'Study Materials', to: '/materials' },
  { label: 'Books', to: '/books' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Help & FAQ', to: '/help' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#102D91] text-white border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-9 h-9 shrink-0" />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {instituteInfo.name}
              </span>
            </Link>
            <p className="text-[#FFD900] text-sm font-semibold">
              “{instituteInfo.tagline}”
            </p>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              Dedicated to practical spoken English, communication skills, functional
              grammar, vocabulary, and personality development under the guidance of{' '}
              {instituteInfo.director.name}.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/80 hover:text-[#FFD900] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Contact & Enquiry</h3>
            <ul className="space-y-3 text-sm text-white/85">
              {instituteInfo.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="inline-flex items-center gap-2 hover:text-[#FFD900] transition-colors font-mono-tabular"
                  >
                    <Phone className="w-4 h-4 text-[#FFD900] shrink-0" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={createGeneralEnquiryURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FFD900] font-semibold hover:underline"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </li>
              <li className="text-xs text-white/70 leading-relaxed pt-1">
                Phone numbers reflect institute brochure references. Opening WhatsApp
                initiates an enquiry and does not automatically finalize enrollment.
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Connect</h3>
            <ul className="space-y-2.5 text-sm">
              {instituteInfo.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#FFD900] transition-colors"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <p>
            © {currentYear} {instituteInfo.name}. All rights reserved.
          </p>
          <p>
            Directed by {instituteInfo.director.name} ·{' '}
            <Link to="/help" className="underline hover:text-[#FFD900]">
              Help & FAQ
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
