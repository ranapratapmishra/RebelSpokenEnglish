import { instituteInfo } from '../data/institute';

/**
 * Official WhatsApp click-to-chat URL generator.
 * Note: Opening WhatsApp starts an enquiry conversation only and does not
 * automatically complete a course enrollment.
 */
export function createWhatsAppURL(message: string): string {
  const cleanPhone = instituteInfo.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function createGeneralEnquiryURL(): string {
  return createWhatsAppURL(
    'Hello REBEL Spoken English, I want to know more about your courses, batch timings, and admission process.'
  );
}

export function createCourseEnquiryURL(courseTitle: string): string {
  return createWhatsAppURL(
    `Hello REBEL Spoken English, I am interested in the "${courseTitle}" course. Please share the latest syllabus, batch schedule, and confirmed fee details.`
  );
}

export function createBookEnquiryURL(bookTitle: string): string {
  return createWhatsAppURL(
    `Hello REBEL Spoken English, please share the official Amazon purchase link and availability for the book "${bookTitle}".`
  );
}

export function createDemoEnquiryURL(lectureTitle?: string): string {
  const message = lectureTitle
    ? `Hello REBEL Spoken English, I would like the official demo lecture link and upcoming class details for "${lectureTitle}".`
    : 'Hello REBEL Spoken English, I would like to attend a demo lecture and learn about upcoming online and offline batches.';
  return createWhatsAppURL(message);
}

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function formatContactEnquiryMessage(payload: ContactEnquiryPayload): string {
  return [
    'Hello REBEL Spoken English,',
    '',
    `Name: ${payload.fullName.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Subject: ${payload.subject.trim()}`,
    '',
    'Message:',
    payload.message.trim(),
  ].join('\n');
}
