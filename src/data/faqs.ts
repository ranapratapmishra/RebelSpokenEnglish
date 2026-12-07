export type FAQCategory =
  | 'Course Information'
  | 'Course Duration'
  | 'Fee Structure'
  | 'Online & Offline Classes'
  | 'Demo Lectures'
  | 'Books'
  | 'Contact & Enrollment';

export interface FAQItem {
  id: number;
  category: FAQCategory;
  question: string;
  answer: string;
}

export const faqCategories: Array<'All' | FAQCategory> = [
  'All',
  'Course Information',
  'Course Duration',
  'Fee Structure',
  'Online & Offline Classes',
  'Demo Lectures',
  'Books',
  'Contact & Enrollment',
];

export const faqs: FAQItem[] = [
  {
    id: 1,
    category: 'Course Information',
    question: 'What courses are offered at REBEL Spoken English?',
    answer:
      'REBEL Spoken English currently presents two main course tracks: REBEL Spoken English (our flagship spoken English, grammar, vocabulary, pronunciation, and confidence program) and REBEL Fly (a specialized communication and confidence track). You can explore both on the Courses page and message us on WhatsApp for the latest detailed batch syllabus.',
  },
  {
    id: 2,
    category: 'Course Information',
    question: 'Can complete beginners or Hindi-medium students join?',
    answer:
      'Yes. Our guiding philosophy is "Love Hindi, Speak English!" Courses are specifically structured to help beginners, Hindi-medium learners, students, and interview candidates overcome hesitation and develop clear, confident spoken English step by step.',
  },
  {
    id: 3,
    category: 'Course Duration',
    question: 'How long does the REBEL Spoken English course take?',
    answer:
      'Institute brochure references mention a five-month course structure for spoken English. Because batch schedules and track timelines can vary between REBEL Spoken English and REBEL Fly, please confirm the exact duration for your preferred batch directly on WhatsApp.',
  },
  {
    id: 4,
    category: 'Fee Structure',
    question: 'What is the fee structure for courses?',
    answer:
      'Institute brochure references show ₹7,000 for one-time payment and ₹8,000 for a two-instalment option. All fees are subject to official confirmation by the institute for the active batch. Please enquire via WhatsApp for confirmed current fees before making any payment.',
  },
  {
    id: 5,
    category: 'Online & Offline Classes',
    question: 'Are both online and offline classes available?',
    answer:
      'Yes, REBEL Spoken English provides information on both offline classroom learning (including classroom activities, debates, group discussions, and outdoor sessions) and online learning options. Live streaming and automated scheduling are planned for future platform releases; for now, batch timings and mode availability are shared via WhatsApp.',
  },
  {
    id: 6,
    category: 'Demo Lectures',
    question: 'How can I watch a demo lecture before joining?',
    answer:
      'You can explore our demo lecture topics on the Live Classes page, open YouTube demo sessions, or message us directly on WhatsApp to request the latest official demo lecture link and upcoming trial class information.',
  },
  {
    id: 7,
    category: 'Books',
    question: 'Which educational books are published by REBEL Spoken English?',
    answer:
      'Three books are featured on our Books page: "REBEL Communication Guide", "Mastering Personality and Soft Skills", and "From Blank Mind to Brilliant Sentences". Each book card includes a Buy Now button pointing to Amazon as well as a WhatsApp option to request the direct verified product link.',
  },
  {
    id: 8,
    category: 'Contact & Enrollment',
    question: 'How do I enroll in a course? Does clicking WhatsApp complete admission?',
    answer:
      'WhatsApp is our primary enquiry method in this version of the website. Clicking "Enroll Now" or preparing an enquiry through the Contact page opens a pre-filled WhatsApp message to the institute. Opening WhatsApp starts an enquiry conversation only—it does not automatically complete enrollment or process online payment. Our admissions team will guide you through official enrollment steps.',
  },
  {
    id: 9,
    category: 'Contact & Enrollment',
    question: 'Does the Contact form send an automated email or store my data online?',
    answer:
      'No. This Version 1.0 website is a frontend-only release without a backend database or automated email server. When you complete the Contact form, it validates your inputs and prepares a formatted WhatsApp message that you can review and choose to open in WhatsApp.',
  },
  {
    id: 10,
    category: 'Contact & Enrollment',
    question: 'Will there be a student login portal or online payment in the future?',
    answer:
      'Yes. Future phases of the REBEL Spoken English platform are planned to introduce student accounts, online course enrollment management, secure payment integration, protected study materials, and progress tracking. In Version 1.0, all enquiries are handled directly via WhatsApp and phone.',
  },
];
