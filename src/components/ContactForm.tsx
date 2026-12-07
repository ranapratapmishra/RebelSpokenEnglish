import { AlertCircle, CheckCircle2, Copy, MessageCircle, RotateCcw } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  createWhatsAppURL,
  formatContactEnquiryMessage,
  type ContactEnquiryPayload,
} from '../utils/whatsapp';
import { Button } from './Button';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const initialValues: ContactEnquiryPayload = {
  fullName: '',
  email: '',
  phone: '',
  subject: 'Course Enquiry — REBEL Spoken English',
  message: '',
};

const subjectOptions = [
  'Course Enquiry — REBEL Spoken English',
  'Course Enquiry — REBEL Fly',
  'Demo Lecture & Batch Timings',
  'Educational Books Purchase',
  'General Institute Support',
];

function validateForm(values: ContactEnquiryPayload): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please select or enter a subject for your enquiry.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a brief message (at least 10 characters).';
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactEnquiryPayload>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof ContactEnquiryPayload, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMessage) {
      setPreparedMessage(null);
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formatted = formatContactEnquiryMessage(values);
    setPreparedMessage(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setPreparedMessage(null);
    setCopied(false);
  };

  const inputBase =
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#101014] placeholder:text-[#4E5568]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#102D91]/25';

  return (
    <div className="bg-white rounded-2xl border border-[#E2E6F0] p-6 sm:p-8">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-[#102D91]">
          Prepare Your WhatsApp Enquiry
        </h3>
        <p className="text-sm text-[#4E5568] mt-1.5 leading-relaxed">
          Complete the fields below to validate and format your enquiry message. In this
          frontend release, messages are not stored on a server—you review your message
          and send it directly via WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-fullName"
              className="block text-sm font-semibold text-[#101014] mb-1.5"
            >
              Full Name <span className="text-[#F00016]" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your full name"
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              className={`${inputBase} ${
                errors.fullName ? 'border-[#F00016]' : 'border-[#E2E6F0] focus:border-[#102D91]'
              }`}
            />
            {errors.fullName && (
              <p
                id="error-fullName"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C80012]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-[#101014] mb-1.5"
            >
              Phone Number <span className="text-[#F00016]" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="e.g. 9876543210"
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : undefined}
              className={`${inputBase} font-mono-tabular ${
                errors.phone ? 'border-[#F00016]' : 'border-[#E2E6F0] focus:border-[#102D91]'
              }`}
            />
            {errors.phone && (
              <p
                id="error-phone"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C80012]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#101014] mb-1.5"
            >
              Email Address <span className="text-[#F00016]" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              className={`${inputBase} ${
                errors.email ? 'border-[#F00016]' : 'border-[#E2E6F0] focus:border-[#102D91]'
              }`}
            />
            {errors.email && (
              <p
                id="error-email"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C80012]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-semibold text-[#101014] mb-1.5"
            >
              Subject <span className="text-[#F00016]" aria-hidden="true">*</span>
            </label>
            <select
              id="contact-subject"
              name="subject"
              value={values.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              className={`${inputBase} ${
                errors.subject ? 'border-[#F00016]' : 'border-[#E2E6F0] focus:border-[#102D91]'
              }`}
            >
              {subjectOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.subject && (
              <p
                id="error-subject"
                role="alert"
                className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C80012]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errors.subject}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#101014] mb-1.5"
          >
            Message <span className="text-[#F00016]" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="Share your preferred course, current comfort level in English, or preferred class mode (online/offline)..."
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            className={`${inputBase} resize-y ${
              errors.message ? 'border-[#F00016]' : 'border-[#E2E6F0] focus:border-[#102D91]'
            }`}
          />
          {errors.message && (
            <p
              id="error-message"
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C80012]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button type="submit" variant="primary" size="md">
            Prepare WhatsApp Message
          </Button>
          <Button type="button" onClick={handleReset} variant="ghost" size="md">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Form</span>
          </Button>
        </div>
      </form>

      {preparedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 p-5 rounded-xl bg-[#F3F5FB] border border-[#102D91]/25 space-y-4"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-bold text-[#102D91]">
                Enquiry Message Ready — Choose to Open WhatsApp
              </p>
              <p className="text-xs text-[#4E5568] mt-1 leading-relaxed">
                Your details have been validated locally and were not sent to a server.
                Click below to open WhatsApp with this message pre-filled. Opening
                WhatsApp begins an enquiry and does not automatically finalize enrollment.
              </p>
            </div>
          </div>

          <pre className="p-4 rounded-lg bg-white border border-[#E2E6F0] text-xs text-[#101014] whitespace-pre-wrap font-mono-tabular leading-relaxed">
            {preparedMessage}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              as="a"
              href={createWhatsAppURL(preparedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Open in WhatsApp</span>
            </Button>
            <Button type="button" onClick={handleCopy} variant="outline" size="sm">
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>{copied ? 'Copied to Clipboard' : 'Copy Message'}</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
