export interface DemoLecture {
  id: number;
  title: string;
  topicArea: string;
  speaker: string;
  description: string;
  takeaways: string[];
  youtubeUrl: string;
  linkNote: string;
}

export interface ClassModeInfo {
  id: string;
  mode: 'Online Classes' | 'Offline Classroom';
  headline: string;
  description: string;
  highlights: string[];
  idealFor: string;
}

export const classModes: ClassModeInfo[] = [
  {
    id: 'online',
    mode: 'Online Classes',
    headline: 'Guided Spoken English Learning From Anywhere',
    description:
      'Structured online guidance and demo lecture access designed for learners who want REBEL Spoken English teaching methods from home or outside the city.',
    highlights: [
      'Interactive concept explanations with practical speaking drills',
      'Guided grammar, vocabulary, and everyday conversation practice',
      'Demo lecture previews available before batch enrollment',
      'Current online batch availability and timings confirmed via WhatsApp',
    ],
    idealFor: 'Remote students, college learners, and working professionals',
  },
  {
    id: 'offline',
    mode: 'Offline Classroom',
    headline: 'Immersive In-Person Practice & Stage Activities',
    description:
      'Classroom-centered learning featuring face-to-face speaking sessions, group discussions, parliamentary debates, hesitation removal, and personality activities.',
    highlights: [
      'Direct in-person mentoring and real-time pronunciation feedback',
      'Stage speaking, parliamentary debate, and group discussion rounds',
      'Outdoor classes, tours, and hesitation-removal programs',
      'Verified campus location and batch schedule shared on enquiry',
    ],
    idealFor: 'Local students seeking full classroom immersion and stage activities',
  },
];

export const demoLectures: DemoLecture[] = [
  {
    id: 1,
    title: 'Love Hindi, Speak English: Overcoming Translation Hesitation',
    topicArea: 'Spoken English Foundations',
    speaker: 'Kanhaiya Sir',
    description:
      'Discover how to respect your Hindi foundation while training your mind to form clear, direct English sentences without freezing mid-conversation.',
    takeaways: [
      'Why word-for-word translation slows down spoken fluency',
      'Simple thought-framing habits you can start today',
      'How REBEL batches guide beginners step by step',
    ],
    youtubeUrl:
      'https://www.youtube.com/results?search_query=REBEL+Spoken+English+Kanhaiya+Sir+demo+class',
    linkNote:
      'Opens YouTube demo search until official individual lecture video URLs are linked by the institute.',
  },
  {
    id: 2,
    title: 'Practical Grammar That Actually Shows Up in Daily Speech',
    topicArea: 'Functional Grammar',
    speaker: 'Kanhaiya Sir',
    description:
      'A practical breakdown of how core sentence structures and tenses work in everyday conversation instead of rote textbook memorization.',
    takeaways: [
      'Focusing on high-frequency spoken sentence patterns',
      'Fixing common everyday tense and verb-form slips',
      'Turning grammar clarity into natural speaking speed',
    ],
    youtubeUrl:
      'https://www.youtube.com/results?search_query=REBEL+Spoken+English+grammar+spoken+class',
    linkNote:
      'Opens YouTube demo search until official individual lecture video URLs are linked by the institute.',
  },
  {
    id: 3,
    title: 'Stage Confidence, Group Discussions & Interview Readiness',
    topicArea: 'Personality & Confidence',
    speaker: 'Kanhaiya Sir',
    description:
      'See how REBEL Spoken English builds composure, clear voice projection, and structured speaking for interviews, debates, and public presentations.',
    takeaways: [
      'Practical hesitation-removal methods for first-time speakers',
      'Structuring answers calmly under interview pressure',
      'Overview of classroom debates and personality sessions',
    ],
    youtubeUrl:
      'https://www.youtube.com/results?search_query=REBEL+Spoken+English+personality+development+debate',
    linkNote:
      'Opens YouTube demo search until official individual lecture video URLs are linked by the institute.',
  },
];
