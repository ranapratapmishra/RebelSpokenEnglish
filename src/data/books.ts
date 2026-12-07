export interface Book {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  shortDescription: string;
  fullDescription: string;
  focusArea: string;
  highlights: string[];
  amazonUrl: string;
  amazonUrlStatusNote: string;
  coverTheme: {
    primary: string;
    secondary: string;
    accent: string;
    editionLabel: string;
  };
}

export const books: Book[] = [
  {
    id: 1,
    slug: 'rebel-communication-guide',
    title: 'REBEL Communication Guide',
    subtitle: 'Practical Foundations for Everyday Spoken English',
    author: 'Kanhaiya Sir · REBEL Spoken English',
    shortDescription:
      'A practical learner’s companion covering everyday conversation patterns, clarity in spoken expression, and hesitation-free communication habits.',
    fullDescription:
      'Designed specifically for learners transitioning from classroom theory to confident real-world conversation. The REBEL Communication Guide organizes daily dialogue structures, situational expressions, and actionable speaking drills used across REBEL batches.',
    focusArea: 'Spoken Communication',
    highlights: [
      'Structured everyday conversation patterns for real situations',
      'Practical tips for overcoming hesitation and building fluency',
      'Clear bridging methods tailored for Hindi-speaking learners',
      'Ideal companion for classroom practice and self-study',
    ],
    amazonUrl:
      'https://www.amazon.in/s?k=REBEL+Communication+Guide+Spoken+English',
    amazonUrlStatusNote:
      'Opens Amazon India search until the direct publisher product URL is finalized by the institute.',
    coverTheme: {
      primary: '#102D91',
      secondary: '#1B3FB5',
      accent: '#FFD900',
      editionLabel: 'Communication Series · Vol. 01',
    },
  },
  {
    id: 2,
    slug: 'mastering-personality-and-soft-skills',
    title: 'Mastering Personality and Soft Skills',
    subtitle: 'Confidence, Etiquette & Interview Readiness',
    author: 'Kanhaiya Sir · REBEL Spoken English',
    shortDescription:
      'A structured handbook on personal presentation, body language, group discussion confidence, and workplace soft skills for students and professionals.',
    fullDescription:
      'Speaking well is only half the impression—how you carry yourself, listen actively, and communicate under pressure shapes every opportunity. Mastering Personality and Soft Skills brings together REBEL’s practical guidance on demeanor, stage confidence, and interview readiness.',
    focusArea: 'Personality & Soft Skills',
    highlights: [
      'Body language, voice presence, and professional etiquette',
      'Group discussion participation and structured argumentation',
      'Interview preparation frameworks for students and job seekers',
      'Daily mindset habits for calm, confident public speaking',
    ],
    amazonUrl:
      'https://www.amazon.in/s?k=Mastering+Personality+and+Soft+Skills+REBEL',
    amazonUrlStatusNote:
      'Opens Amazon India search until the direct publisher product URL is finalized by the institute.',
    coverTheme: {
      primary: '#650080',
      secondary: '#94007A',
      accent: '#FFD900',
      editionLabel: 'Soft Skills Series · Vol. 02',
    },
  },
  {
    id: 3,
    slug: 'from-blank-mind-to-brilliant-sentences',
    title: 'From Blank Mind to Brilliant Sentences',
    subtitle: 'Structured Thinking & Fluent Sentence Framing',
    author: 'Kanhaiya Sir · REBEL Spoken English',
    shortDescription:
      'Focused on solving the most common learner block—knowing what you want to say yet freezing mid-sentence—through repeatable sentence-building methods.',
    fullDescription:
      'Many learners know grammar rules and vocabulary yet go blank the moment they need to speak. From Blank Mind to Brilliant Sentences breaks down how to organize thoughts rapidly, choose accurate structures, and form expressive English sentences effortlessly.',
    focusArea: 'Sentence Mastery & Fluency',
    highlights: [
      'Step-by-step techniques to stop freezing during live conversations',
      'Practical sentence-framing patterns from simple to expressive',
      'Vocabulary activation exercises that move words into daily speech',
      'Self-practice drills for sustained fluency growth',
    ],
    amazonUrl:
      'https://www.amazon.in/s?k=From+Blank+Mind+to+Brilliant+Sentences',
    amazonUrlStatusNote:
      'Opens Amazon India search until the direct publisher product URL is finalized by the institute.',
    coverTheme: {
      primary: '#C00072',
      secondary: '#F00016',
      accent: '#FFD900',
      editionLabel: 'Fluency Series · Vol. 03',
    },
  },
];
