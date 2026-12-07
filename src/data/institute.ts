export interface ContactPhone {
  display: string;
  tel: string;
  label: string;
}

export interface SocialLink {
  name: 'YouTube' | 'Instagram' | 'Facebook' | 'X (Twitter)';
  handle: string;
  url: string;
  statusNote: string;
}

export const instituteInfo = {
  name: 'REBEL Spoken English',
  shortName: 'REBEL',
  tagline: 'Love Hindi, Speak English!',
  heroHeading: 'Speak English With Confidence.',
  heroSubheading:
    'Build practical spoken English fluency, clear grammar, strong vocabulary, and lasting stage confidence with structured guidance from Kanhaiya Sir.',
  director: {
    name: 'Kanhaiya Sir',
    role: 'Director & Lead Educator',
    teachingJourneyReference: '2009',
    summary:
      'Leading REBEL Spoken English with a practical, student-first approach that bridges Hindi thinking into confident, natural English communication.',
    philosophy:
      'We respect our learners’ roots in Hindi while giving them structured, everyday tools to think, converse, debate, and present fluently in English without hesitation.',
    focusAreas: [
      'Practical Spoken English & Fluency Building',
      'Functional Grammar & Sentence Formation',
      'Hesitation Removal & Stage Confidence',
      'Personality Development & Interview Readiness',
    ],
  },
  history: {
    establishmentReference: '1992',
    teachingJourneyReference: '2009',
    verificationNote:
      'Historical milestones (1992 institute establishment and 2009 teaching journey) reflect brochure references and remain subject to final institute confirmation.',
  },
  mission:
    'To help Hindi-medium learners, beginners, students, and working professionals overcome hesitation and communicate clearly and confidently in spoken English.',
  vision:
    'To create an encouraging educational space where practical conversation, structured grammar, vocabulary building, and personality development prepare learners for academic, career, and everyday success.',
  phones: [
    {
      display: '+91 97986 69912',
      tel: '+919798669912',
      label: 'Primary Enquiry Desk (Brochure Reference)',
    },
    {
      display: '+91 79911 63760',
      tel: '+917991163760',
      label: 'Admissions Support (Brochure Reference)',
    },
  ] as ContactPhone[],
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ||
    '919798669912',
  emailStatus: 'Official enquiry email will be updated upon institute confirmation.',
  address: {
    summary: 'REBEL Spoken English Campus',
    verificationNote:
      'Exact building and landmark directions are shared directly via WhatsApp upon enquiry while official brochure address details are being finalized.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=REBEL+Spoken+English',
  },
  socials: [
    {
      name: 'YouTube',
      handle: 'REBEL Spoken English',
      url: 'https://www.youtube.com/results?search_query=REBEL+Spoken+English+Kanhaiya+Sir',
      statusNote: 'Demo lectures & spoken English guidance',
    },
    {
      name: 'Instagram',
      handle: '@rebelspokenenglish',
      url: 'https://www.instagram.com/',
      statusNote: 'Official handle link pending confirmation',
    },
    {
      name: 'Facebook',
      handle: 'REBEL Spoken English',
      url: 'https://www.facebook.com/',
      statusNote: 'Official page link pending confirmation',
    },
    {
      name: 'X (Twitter)',
      handle: '@rebelspokeneng',
      url: 'https://x.com/',
      statusNote: 'Official profile link pending confirmation',
    },
  ] as SocialLink[],
  targetAudience: [
    'Students interested in learning spoken English',
    'Beginners who want to improve everyday English communication',
    'Candidates preparing for job and academic interviews',
    'Individuals focusing on personality development and stage confidence',
    'Learners strengthening grammar and practical vocabulary',
    'Existing REBEL Spoken English students and readers of our books',
  ],
  learningFeatures: [
    {
      number: '01',
      title: 'Spoken English',
      description:
        'Structured speaking drills that take learners from hesitant phrases to clear, natural everyday sentences.',
    },
    {
      number: '02',
      title: 'Grammar',
      description:
        'Functional grammar explained simply so you apply tenses, structures, and connectors directly in speech.',
    },
    {
      number: '03',
      title: 'Vocabulary',
      description:
        'High-utility daily words, expressions, and situational phrases designed for real conversations and interviews.',
    },
    {
      number: '04',
      title: 'Conversation',
      description:
        'Guided dialogues, role-plays, and interactive peer discussions that turn textbook knowledge into fluency.',
    },
    {
      number: '05',
      title: 'Pronunciation',
      description:
        'Clarity of articulation, word stress, and natural pacing so listeners understand you effortlessly.',
    },
    {
      number: '06',
      title: 'Confidence Development',
      description:
        'Step-by-step hesitation removal through stage speaking, group discussions, and constructive feedback.',
    },
  ],
  whyChooseRebel: [
    {
      title: 'Experienced Faculty Guidance',
      description:
        'Structured mentorship led by Director Kanhaiya Sir with clear explanations tailored for Indian learners.',
    },
    {
      title: 'Interactive Classes',
      description:
        'Active classroom participation rather than passive note-taking, keeping every learner engaged.',
    },
    {
      title: 'Practical Conversation Focus',
      description:
        'Real-life speaking scenarios, daily conversation practice, and group discussions in every phase.',
    },
    {
      title: 'Personality Development',
      description:
        'Body language, etiquette, presentation readiness, and communication confidence alongside English skills.',
    },
    {
      title: 'Clear Grammar Foundation',
      description:
        'Concept clarity that bridges Hindi sentence thinking with accurate spoken English expression.',
    },
    {
      title: 'Regular Guided Practice',
      description:
        'Consistent drills, speaking prompts, and structured activities that build lasting communication habits.',
    },
  ],
  programOverviewPoints: [
    {
      value: '02',
      label: 'Core Course Tracks',
      detail: 'REBEL Spoken English & REBEL Fly',
    },
    {
      value: '06',
      label: 'Learning Pillars',
      detail: 'Spoken, Grammar, Vocab, Conversation, Pronunciation & Confidence',
    },
    {
      value: '08',
      label: 'Practical Activities',
      detail: 'Debates, GDs, outdoor sessions, hesitation removal & more',
    },
    {
      value: '03',
      label: 'Authored Books',
      detail: 'Communication, Soft Skills & Sentence Mastery guides',
    },
  ],
};
